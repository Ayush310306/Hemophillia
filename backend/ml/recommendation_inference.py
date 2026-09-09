#!/usr/bin/env python3
import json
import os
import sys
from datetime import datetime

import joblib
import pandas as pd

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.environ.get(
    "HEMOPHYSIO_MODEL_PATH",
    os.path.join(BASE, "ml_models", "hemophysio_exercise_recommendation_model.pkl"),
)
META_PATH = os.environ.get(
    "HEMOPHYSIO_META_PATH",
    os.path.join(BASE, "ml_models", "hemophysio_exercise_model_metadata.pkl"),
)

FEATURES = [
    "current_bleeding",
    "days_since_last_bleed_or_current_phase_day",
    "phase",
    "bleeding_pattern",
    "bleed_frequency",
    "affected_joint",
    "currently_undergoing_physiotherapy",
    "physiotherapy_location",
    "sessions_per_week",
    "session_duration",
    "current_treatment",
    "equipment_used",
    "physiotherapy_helping",
    "exercise_problem",
]


def norm(value, default=""):
    if value is None:
        return default
    return str(value).strip()


def phase_from_days(days):
    try:
        d = int(days)
    except Exception:
        d = 30
    if d <= 3:
        return "IMPENDING_OR_ACTIVE_BLEEDING"
    if d <= 7:
        return "SUBACUTE_PHASE"
    if d <= 20:
        return "REHAB_PHASE"
    return "FUNCTIONAL_RECOVERY"


def dosage(category, phase):
    table = {
        "Knee": (1, "10-15") if phase == "SUBACUTE_PHASE" else (2, "10-15"),
        "Ankle": (2, "10-15"),
        "Elbow": (2, "10-12"),
        "Shoulder": (2, "10-12"),
        "Hip": (2, "10-15"),
        "Lumbar Spine": (2, "10-12"),
        "Balance": (2, "20-30 sec"),
        "Breathing": (1, "5-10"),
    }
    return table.get(category, (1, "10"))


def frequency(phase):
    return {
        "SUBACUTE_PHASE": "3 times/week",
        "REHAB_PHASE": "5 times/week",
        "FUNCTIONAL_RECOVERY": "daily",
    }.get(phase, "as advised")


def safety_engine(patient):
    current_bleeding = norm(patient.get("current_bleeding"), "no").lower()
    bleeding_type = norm(patient.get("bleeding_type"), "").lower()
    problem = norm(patient.get("exercise_problem"), "none").lower()
    swelling = norm(patient.get("swelling"), "no").lower()
    try:
        pain = float(patient.get("pain_level", 0) or 0)
    except Exception:
        pain = 0

    if (
        current_bleeding in {"yes", "active", "joint_bleed", "muscle_bleed"}
        or bleeding_type in {"joint_bleed", "muscle_bleed"}
        or problem in {"new bleeding", "increased swelling"}
        or swelling == "increased"
    ):
        return {
            "status": "ACTIVE_BLEEDING",
            "allow_ml": False,
            "guidance": [
                "Stop exercise.",
                "Avoid unnecessary movement.",
                "Avoid weight-bearing on the affected area.",
                "Follow the patient's established clinical bleeding-management plan.",
                "Seek appropriate clinical guidance.",
            ],
        }

    if bleeding_type in {"mucosal", "systemic"} or pain >= 7:
        return {
            "status": "CLINICAL_REVIEW_REQUIRED",
            "allow_ml": False,
            "guidance": ["Exercise recommendation requires clinical review."],
        }

    return {"status": "SAFE_FOR_RECOMMENDATION", "allow_ml": True, "guidance": []}


def recommend(patient, top_k=2):
    safety = safety_engine(patient)
    if not safety["allow_ml"]:
        return {
            "status": safety["status"],
            "source": "SAFETY_ENGINE",
            "recommendations": [],
            "guidance": safety["guidance"],
        }

    if not os.path.exists(MODEL_PATH) or not os.path.exists(META_PATH):
        raise FileNotFoundError(
            "ML model files not found. Put hemophysio_exercise_recommendation_model.pkl "
            "and hemophysio_exercise_model_metadata.pkl inside backend/ml_models."
        )

    model = joblib.load(MODEL_PATH)
    metadata = joblib.load(META_PATH)
    catalogue = pd.DataFrame(metadata.get("catalogue", []))

    defaults = {
        "current_bleeding": "no",
        "days_since_last_bleed_or_current_phase_day": 30,
        "phase": "FUNCTIONAL_RECOVERY",
        "bleeding_pattern": "none",
        "bleed_frequency": "none",
        "affected_joint": "knee",
        "currently_undergoing_physiotherapy": "no",
        "physiotherapy_location": "none",
        "sessions_per_week": 0,
        "session_duration": 0,
        "current_treatment": "factor_replacement",
        "equipment_used": "none",
        "physiotherapy_helping": "not_applicable",
        "exercise_problem": "none",
    }

    row = {f: patient.get(f, defaults[f]) for f in FEATURES}
    row["affected_joint"] = norm(row["affected_joint"], "knee").lower()
    row["phase"] = phase_from_days(row["days_since_last_bleed_or_current_phase_day"])
    input_df = pd.DataFrame([row], columns=FEATURES)

    probabilities = model.predict_proba(input_df)[0]
    classes = list(model.named_steps["model"].classes_)
    ranked = sorted(zip(classes, probabilities), key=lambda x: x[1], reverse=True)

    joint = row["affected_joint"]
    allowed_categories = {"Breathing"}
    joint_category = {
        "knee": "Knee",
        "ankle": "Ankle",
        "elbow": "Elbow",
        "shoulder": "Shoulder",
        "hip": "Hip",
    }.get(joint)
    if joint_category:
        allowed_categories.add(joint_category)

    recommendations = []
    for exercise_name, probability in ranked:
        if len(recommendations) >= int(top_k):
            break
        match = catalogue[catalogue["exercise"] == exercise_name]
        if match.empty:
            continue
        item = match.iloc[0]
        category = item["category"]
        if category not in allowed_categories:
            continue
        sets, reps = dosage(category, row["phase"])
        recommendations.append({
            "exerciseId": str(exercise_name).lower().replace(" ", "_"),
            "exerciseName": str(exercise_name),
            "type": "GENERAL" if category == "Breathing" else "JOINT",
            "joint": None if category == "Breathing" else joint,
            "category": str(category),
            "source": "ML",
            "status": "PENDING_DOCTOR_REVIEW",
            "mlConfidence": round(float(probability), 4),
            "sets": sets,
            "repetitionsOrDuration": reps,
            "frequency": frequency(row["phase"]),
            "purpose": str(item["purpose"]),
            "recommendedAt": datetime.utcnow().isoformat() + "Z",
        })

    # The catalogue has no wrist-specific category. Do not invent one.
    if joint == "wrist" and not recommendations:
        breathing = catalogue[catalogue["category"] == "Breathing"]
        if not breathing.empty:
            item = breathing.iloc[0]
            sets, reps = dosage("Breathing", row["phase"])
            recommendations.append({
                "exerciseId": str(item["exercise"]).lower().replace(" ", "_"),
                "exerciseName": str(item["exercise"]),
                "type": "GENERAL",
                "joint": None,
                "category": "Breathing",
                "source": "RULE_FALLBACK",
                "status": "PENDING_DOCTOR_REVIEW",
                "mlConfidence": None,
                "sets": sets,
                "repetitionsOrDuration": reps,
                "frequency": frequency(row["phase"]),
                "purpose": str(item["purpose"]),
                "recommendedAt": datetime.utcnow().isoformat() + "Z",
            })

    return {
        "status": "RECOMMENDATIONS_GENERATED",
        "source": "ML",
        "recommendations": recommendations,
        "guidance": [],
        "phase": row["phase"],
    }


def main():
    payload = json.load(sys.stdin)
    result = recommend(payload, int(payload.get("top_k", 2)))
    print(json.dumps(result, ensure_ascii=False))


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(json.dumps({"error": str(exc)}))
        sys.exit(1)
