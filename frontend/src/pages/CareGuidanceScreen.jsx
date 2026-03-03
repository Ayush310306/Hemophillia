import React from "react";

const CareGuidanceScreen = () => {
  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">AI Care Guidance Dashboard</h2>
        <p className="card-subtitle">
          General guidance on safety, activity, and when to seek medical help.
        </p>
      </div>
      <section style={{ marginBottom: "1rem" }}>
        <h3 style={{ fontSize: "1rem" }}>Immediate Action & Safety Alerts</h3>
        <ul style={{ fontSize: "0.9rem" }}>
          <li>Rest the affected joint or muscle during active bleeding.</li>
          <li>Avoid self-medication with painkillers like aspirin or ibuprofen.</li>
          <li>If swelling, severe pain, or head injury is present, seek urgent care.</li>
        </ul>
      </section>
      <section style={{ marginBottom: "1rem" }}>
        <h3 style={{ fontSize: "1rem" }}>Activity Recommendations</h3>
        <ul style={{ fontSize: "0.9rem" }}>
          <li>Prefer low-impact activities like walking, swimming, or cycling.</li>
          <li>Avoid high-impact contact sports that increase bleeding risk.</li>
          <li>Discuss any new exercise plan with your hematologist or physiotherapist.</li>
        </ul>
      </section>
      <section>
        <h3 style={{ fontSize: "1rem" }}>Monitoring & When to Seek Help</h3>
        <ul style={{ fontSize: "0.9rem" }}>
          <li>Watch for increasing joint swelling, warmth, or loss of movement.</li>
          <li>Seek medical attention for blood in urine or stool.</li>
          <li>
            If you develop headache, vomiting, or confusion after injury, go to an
            emergency department immediately.
          </li>
        </ul>
      </section>
      <p className="disclaimer">
        This guidance is general in nature and does not replace advice from your
        treating hematologist or physiotherapist.
      </p>
    </div>
  );
};

export default CareGuidanceScreen;

