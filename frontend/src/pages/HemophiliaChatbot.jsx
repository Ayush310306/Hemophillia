            //     // import { useState, useEffect, useRef } from "react";
            //     // import { useNavigate } from "react-router-dom";
            //     // import "./style.css";

            //     // type Message = {
            //     // from: "bot" | "user";
            //     // text: string;
            //     // };

            //     // export default function Chatbot() {
            //     // const navigate = useNavigate();
            //     // const chatEndRef = useRef<HTMLDivElement>(null);

            //     // const [step, setStep] = useState<number>(() => Number(localStorage.getItem("step")) || -1);
            //     // const [score, setScore] = useState<number>(() => Number(localStorage.getItem("score")) || 0);
            //     // const [completed, setCompleted] = useState(() => localStorage.getItem("completed") === "true");
            //     // const [emergency, setEmergency] = useState(() => localStorage.getItem("emergency") === "true");

            //     // const [explanation, setExplanation] = useState<string[]>(() => {
            //     //     const saved = localStorage.getItem("explanation");
            //     //     return saved ? JSON.parse(saved) : [];
            //     // });

            //     // const [chat, setChat] = useState<Message[]>(() => {
            //     //     const saved = localStorage.getItem("chatHistory");
            //     //     return saved
            //     //     ? JSON.parse(saved)
            //     //     : [
            //     //         {
            //     //             from: "bot",
            //     //             text: `Are you currently experiencing:

            //     // - Head injury
            //     // - Severe bleeding
            //     // - Blood in vomit
            //     // - Joint immobility

            //     // (yes / no)`
            //     //         }
            //     //         ];
            //     // });

            //     // useEffect(() => {
            //     //     localStorage.setItem("chatHistory", JSON.stringify(chat));
            //     //     localStorage.setItem("step", step.toString());
            //     //     localStorage.setItem("score", score.toString());
            //     //     localStorage.setItem("completed", completed.toString());
            //     //     localStorage.setItem("emergency", emergency.toString());
            //     //     localStorage.setItem("explanation", JSON.stringify(explanation));
            //     // }, [chat, step, score, completed, emergency, explanation]);

            //     // useEffect(() => {
            //     //     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
            //     // }, [chat]);

            //     // const questions = [
            //     //     "Do you bleed longer after minor cuts?",
            //     //     "Excess bleeding after dental/surgery?",
            //     //     "Large bruises easily?",
            //     //     "Deep muscle swelling?",
            //     //     "Repeated joint swelling?",
            //     //     "Blood in urine/stool?",
            //     //     "Family history of Hemophilia?",
            //     //     "Heavy menstrual bleeding?",
            //     //     "Previous clotting factor test?"
            //     // ];

            //     // const detect = (input: string) => {
            //     //     const t = input.toLowerCase();
            //     //     if (t.match(/\b(y|yes)\b/)) return "yes";
            //     //     if (t.match(/\b(n|no)\b/)) return "no";
            //     //     if (t.includes("sometimes")) return "sometimes";
            //     //     if (t.includes("often")) return "often";
            //     //     if (t.includes("never")) return "never";
            //     //     if (t.includes("not sure")) return "not_sure";
            //     //     if (t.includes("unknown")) return "unknown";
            //     //     return "other";
            //     // };

            //     // const callAI = async (msg: string) => {
            //     //     try {
            //     //     const res = await fetch("http://localhost:5000/ai", {
            //     //         method: "POST",
            //     //         headers: {"Content-Type": "application/json"},
            //     //         body: JSON.stringify({ message: msg })
            //     //     });
            //     //     const data = await res.json();
            //     //     return data.reply;
            //     //     } catch {
            //     //     return "AI not available.";
            //     //     }
            //     // };

            //     // // ✅ SCORE + EXPLANATION
            //     // const calculateScore = (ans: string, step: number) => {
            //     //     let add = 0;
            //     //     let reason = "";

            //     //     switch (step) {
            //     //     case 0:
            //     //         if (ans === "sometimes") { add = 1; reason = "Occasional prolonged bleeding"; }
            //     //         if (ans === "often") { add = 2; reason = "Frequent prolonged bleeding"; }
            //     //         break;

            //     //     case 1:
            //     //         if (ans === "yes") { add = 2; reason = "Excess bleeding after procedures"; }
            //     //         if (ans === "not_sure") { add = 1; reason = "Uncertain bleeding history"; }
            //     //         break;

            //     //     case 2:
            //     //         if (ans === "sometimes") { add = 1; reason = "Moderate bruising tendency"; }
            //     //         if (ans === "often") { add = 2; reason = "Frequent bruising tendency"; }
            //     //         break;

            //     //     case 3:
            //     //         if (ans === "yes") { add = 2; reason = "Muscle bleeding symptoms"; }
            //     //         break;

            //     //     case 4:
            //     //         if (ans === "yes") { add = 2; reason = "Joint bleeding pattern"; }
            //     //         break;

            //     //     case 5:
            //     //         if (ans === "yes") { add = 2; reason = "Internal bleeding (urine/stool)"; }
            //     //         break;

            //     //     case 6:
            //     //         if (ans === "yes") { add = 2; reason = "Positive family history"; }
            //     //         if (ans === "unknown") { add = 1; reason = "Uncertain family history"; }
            //     //         break;

            //     //     case 7:
            //     //         if (ans === "yes") { add = 1; reason = "Heavy menstrual bleeding"; }
            //     //         break;
            //     //     }

            //     //     return { add, reason };
            //     // };

            //     // const handleAnswer = async (input: string) => {
            //     // setChat(c => [...c, { from: "user", text: input }]);

            //     // const ans = detect(input);

            //     // // 🟢 AFTER COMPLETE → PURE AI CHAT
            //     // if (completed) {
            //     //     const reply = await callAI(input);
            //     //     setChat(c => [...c, { from: "bot", text: reply }]);
            //     //     return;
            //     // }

            //     // // 🤖 USER ASKING QUESTION (MID ASSESSMENT)
            //     // if (ans === "other") {
            //     //     const reply = await callAI(input);

            //     //     setChat(c => [
            //     //     ...c,
            //     //     { from: "bot", text: reply },
            //     //     { from: "bot", text: "👉 Let's continue the assessment." },
            //     //     {
            //     //         from: "bot",
            //     //         text: step === -1
            //     //         ? "Please answer (yes / no)"
            //     //         : questions[step]
            //     //     }
            //     //     ]);

            //     //     return;
            //     // }

            //     // // 🚨 EMERGENCY STEP
            //     // if (step === -1) {
            //     //     if (ans === "yes") {
            //     //     setEmergency(true);
            //     //     setChat(c => [
            //     //         ...c,
            //     //         {
            //     //         from: "bot",
            //     //         text: "🚨 URGENT MEDICAL ATTENTION REQUIRED"
            //     //         }
            //     //     ]);
            //     //     return;
            //     //     }

            //     //     setStep(0);
            //     //     setChat(c => [...c, { from: "bot", text: questions[0] }]);
            //     //     return;
            //     // }

            //     // // ✅ SCORING
            //     // const { add, reason } = calculateScore(ans, step);
            //     // const newScore = score + add;

            //     // if (reason) {
            //     //     setExplanation(prev => [...prev, reason]);
            //     // }

            //     // setScore(newScore);

            //     // const next = step + 1;

            //     // if (next < questions.length) {
            //     //     setStep(next);
            //     //     setChat(c => [...c, { from: "bot", text: questions[next] }]);
            //     // } else {
            //     //     const risk =
            //     //     newScore <= 3 ? "LOW" :
            //     //     newScore <= 7 ? "MODERATE" : "HIGH";

            //     //     localStorage.setItem("report", JSON.stringify({
            //     //     score: newScore,
            //     //     risk,
            //     //     explanation
            //     //     }));

            //     //     setCompleted(true);

            //     //     setChat(c => [
            //     //     ...c,
            //     //     {
            //     //         from: "bot",
            //     //         text: `✅ Assessment completed.
            //     // Risk Level: ${risk}
            //     // 👉 View report for full explanation.`
            //     //     }
            //     //     ]);
            //     // }
            //     // };

            //     // const getOptions = () => {
            //     //     if (step === -1) return ["yes", "no"];
            //     //     if (step === 0 || step === 2) return ["never", "sometimes", "often"];
            //     //     if (step === 1) return ["yes", "no", "not sure"];
            //     //     if (step === 6) return ["yes", "no", "unknown"];
            //     //     return ["yes", "no"];
            //     // };

            //     // return (
            //     //     <div className="chat-container">
            //     //     <h2>🩺 Hemophilia AI Doctor</h2>

            //     //     <div className="chat-box">
            //     //         {chat.map((m, i) => (
            //     //         <div key={i} className={m.from}>{m.text}</div>
            //     //         ))}
            //     //         <div ref={chatEndRef}/>
            //     //     </div>

            //     //     <input
            //     //         placeholder="Type here..."
            //     //         onKeyDown={(e) => {
            //     //         if (e.key === "Enter") {
            //     //             const val = (e.target as HTMLInputElement).value;
            //     //             handleAnswer(val);
            //     //             (e.target as HTMLInputElement).value = "";
            //     //         }
            //     //         }}
            //     //     />


            //     //     {!completed && (
            //     //         <div className="options">
            //     //         {getOptions().map(opt => (
            //     //             <button key={opt} onClick={() => handleAnswer(opt)}>
            //     //             {opt}
            //     //             </button>
            //     //         ))}
            //     //         </div>
            //     //     )}

            //     //     {completed && (
            //     //         <button onClick={() => navigate("/report")}>
            //     //         📄 View Report
            //     //         </button>
            //     //     )}
            //     //     <button
            //     //         onClick={() => {
            //     //             localStorage.clear();
            //     //             window.location.reload();
            //     //         }}
            //     //         >
            //     //         🗑 Clear Chat
            //     //         </button>
            //     //     </div>
            //     // );
            //     // }

            //     import { useState, useEffect, useRef } from "react";
            // import { useNavigate } from "react-router-dom";
            // import "./style.css";

            // type Message = {
            // from: "bot" | "user";
            // text: string;
            // };

            // export default function Chatbot() {
            // const navigate = useNavigate();
            // const chatEndRef = useRef<HTMLDivElement>(null);

            // const [step, setStep] = useState<number>(() => Number(localStorage.getItem("step")) || -1);
            // const [score, setScore] = useState<number>(() => Number(localStorage.getItem("score")) || 0);
            // const [completed, setCompleted] = useState(() => localStorage.getItem("completed") === "true");
            // const [emergency, setEmergency] = useState(() => localStorage.getItem("emergency") === "true");
            // const [isTyping, setIsTyping] = useState(false);

            // const [explanation, setExplanation] = useState<string[]>(() => {
            //     const saved = localStorage.getItem("explanation");
            //     return saved ? JSON.parse(saved) : [];
            // });

            // const [chat, setChat] = useState<Message[]>(() => {
            //     const saved = localStorage.getItem("chatHistory");
            //     return saved
            //     ? JSON.parse(saved)
            //     : [{ from: "bot", text: "Are you currently experiencing:\n\n- Head injury\n- Severe bleeding\n- Blood in vomit\n- Joint immobility\n\n(yes / no)" }];
            // });

            // useEffect(() => {
            //     localStorage.setItem("chatHistory", JSON.stringify(chat));
            //     localStorage.setItem("step", step.toString());
            //     localStorage.setItem("score", score.toString());
            //     localStorage.setItem("completed", completed.toString());
            //     localStorage.setItem("emergency", emergency.toString());
            //     localStorage.setItem("explanation", JSON.stringify(explanation));
            // }, [chat, step, score, completed, emergency, explanation]);

            // useEffect(() => {
            //     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
            // }, [chat, isTyping]);

            // const questions = [
            //     "Do you bleed longer after minor cuts?",
            //     "Excess bleeding after dental/surgery?",
            //     "Large bruises easily?",
            //     "Deep muscle swelling?",
            //     "Repeated joint swelling?",
            //     "Blood in urine/stool?",
            //     "Family history of Hemophilia?",
            //     "Heavy menstrual bleeding?",
            //     "Previous clotting factor test?",
            // ];

            // const detect = (input: string) => {
            //     const t = input.toLowerCase();
            //     if (t.match(/\b(y|yes)\b/)) return "yes";
            //     if (t.match(/\b(n|no)\b/)) return "no";
            //     if (t.includes("sometimes")) return "sometimes";
            //     if (t.includes("often")) return "often";
            //     if (t.includes("never")) return "never";
            //     if (t.includes("not sure")) return "not_sure";
            //     if (t.includes("unknown")) return "unknown";
            //     return "other";
            // };

            // const callAI = async (msg: string) => {
            //     try {
            //     const res = await fetch("http://localhost:5000/ai", {
            //         method: "POST",
            //         headers: { "Content-Type": "application/json" },
            //         body: JSON.stringify({ message: msg }),
            //     });
            //     const data = await res.json();
            //     return data.reply;
            //     } catch {
            //     return "AI not available.";
            //     }
            // };

            // const calculateScore = (ans: string, s: number) => {
            //     let add = 0; let reason = "";
            //     switch (s) {
            //     case 0: if (ans==="sometimes"){add=1;reason="Occasional prolonged bleeding";} if(ans==="often"){add=2;reason="Frequent prolonged bleeding";} break;
            //     case 1: if (ans==="yes"){add=2;reason="Excess bleeding after procedures";} if(ans==="not_sure"){add=1;reason="Uncertain bleeding history";} break;
            //     case 2: if (ans==="sometimes"){add=1;reason="Moderate bruising tendency";} if(ans==="often"){add=2;reason="Frequent bruising tendency";} break;
            //     case 3: if (ans==="yes"){add=2;reason="Muscle bleeding symptoms";} break;
            //     case 4: if (ans==="yes"){add=2;reason="Joint bleeding pattern";} break;
            //     case 5: if (ans==="yes"){add=2;reason="Internal bleeding (urine/stool)";} break;
            //     case 6: if (ans==="yes"){add=2;reason="Positive family history";} if(ans==="unknown"){add=1;reason="Uncertain family history";} break;
            //     case 7: if (ans==="yes"){add=1;reason="Heavy menstrual bleeding";} break;
            //     }
            //     return { add, reason };
            // };

            // const botReply = (text: string, delay = 800) => {
            //     setIsTyping(true);
            //     setTimeout(() => {
            //     setIsTyping(false);
            //     setChat((c) => [...c, { from: "bot", text }]);
            //     }, delay);
            // };

            // const handleAnswer = async (input: string) => {
            //     setChat((c) => [...c, { from: "user", text: input }]);
            //     const ans = detect(input);

            //     if (completed) {
            //     setIsTyping(true);
            //     const reply = await callAI(input);
            //     setIsTyping(false);
            //     setChat((c) => [...c, { from: "bot", text: reply }]);
            //     return;
            //     }

            //     if (ans === "other") {
            //     setIsTyping(true);
            //     const reply = await callAI(input);
            //     setIsTyping(false);
            //     setChat((c) => [
            //         ...c,
            //         { from: "bot", text: reply },
            //         { from: "bot", text: "Let's continue the assessment." },
            //         { from: "bot", text: step === -1 ? "Please answer (yes / no)" : questions[step] },
            //     ]);
            //     return;
            //     }

            //     if (step === -1) {
            //     if (ans === "yes") {
            //         setEmergency(true);
            //         botReply("🚨 URGENT MEDICAL ATTENTION REQUIRED\n\nPlease call emergency services immediately.");
            //         return;
            //     }
            //     setStep(0);
            //     botReply(questions[0]);
            //     return;
            //     }

            //     const { add, reason } = calculateScore(ans, step);
            //     const newScore = score + add;
            //     if (reason) setExplanation((prev) => [...prev, reason]);
            //     setScore(newScore);

            //     const next = step + 1;
            //     if (next < questions.length) {
            //     setStep(next);
            //     botReply(questions[next]);
            //     } else {
            //     const risk = newScore <= 3 ? "LOW" : newScore <= 7 ? "MODERATE" : "HIGH";
            //     localStorage.setItem("report", JSON.stringify({ score: newScore, risk, explanation }));
            //     setCompleted(true);
            //     botReply(`✅ Assessment completed.\nRisk Level: ${risk}\n👉 View report for full explanation.`, 1000);
            //     }
            // };

            // const getOptions = () => {
            //     if (step === -1) return ["yes", "no"];
            //     if (step === 0 || step === 2) return ["never", "sometimes", "often"];
            //     if (step === 1) return ["yes", "no", "not sure"];
            //     if (step === 6) return ["yes", "no", "unknown"];
            //     return ["yes", "no"];
            // };

            // return (
            //     <div className="chat-container">
            //     <h2>🩺 Hemophilia AI Doctor</h2>

            //     <div className="chat-box">
            //         {chat.map((m, i) => (
            //         <div key={i} className={m.from}>{m.text}</div>
            //         ))}

            //         {isTyping && (
            //         <div className="bot typing-bubble">
            //             <span /><span /><span />
            //         </div>
            //         )}

            //         <div ref={chatEndRef} />
            //     </div>

            //     <input
            //         placeholder="Type here..."
            //         onKeyDown={(e) => {
            //         if (e.key === "Enter") {
            //             const val = (e.target as HTMLInputElement).value.trim();
            //             if (val) {
            //             handleAnswer(val);
            //             (e.target as HTMLInputElement).value = "";
            //             }
            //         }
            //         }}
            //     />

            //     {!completed && !isTyping && (
            //         <div className="options">
            //         {getOptions().map((opt) => (
            //             <button key={opt} onClick={() => handleAnswer(opt)}>{opt}</button>
            //         ))}
            //         </div>
            //     )}

            //     {completed && (
            //         <button onClick={() => navigate("/report")}>📄 View Report</button>
            //     )}

            //     <button onClick={() => { localStorage.clear(); window.location.reload(); }}>
            //         🗑 Clear Chat
            //     </button>
            //     </div>
            // );
            // }
        // import { useState, useEffect, useRef } from "react";
        // import { useNavigate } from "react-router-dom";
        // import api from "../apiClient";
        // import "./style.css";

        // export default function Chatbot() {
        // const navigate = useNavigate();
        // const chatEndRef = useRef(null);

        // const [step, setStep] = useState(() => Number(localStorage.getItem("step")) || -1);
        // const [score, setScore] = useState(() => Number(localStorage.getItem("score")) || 0);
        // const [completed, setCompleted] = useState(() => localStorage.getItem("completed") === "true");
        // const [emergency, setEmergency] = useState(() => localStorage.getItem("emergency") === "true");
        // const [isTyping, setIsTyping] = useState(false);

        // const [explanation, setExplanation] = useState(() => {
        //     const saved = localStorage.getItem("explanation");
        //     return saved ? JSON.parse(saved) : [];
        // });

        // const [chat, setChat] = useState(() => {
        //     const saved = localStorage.getItem("chatHistory");
        //     return saved
        //     ? JSON.parse(saved)
        //     : [
        //         {
        //             from: "bot",
        //             text:
        //             "Are you currently experiencing:\n\n- Head injury\n- Severe bleeding\n- Blood in vomit\n- Joint immobility\n\n(yes / no)",
        //         },
        //         ];
        // });

        // useEffect(() => {
        //     localStorage.setItem("chatHistory", JSON.stringify(chat));
        //     localStorage.setItem("step", step.toString());
        //     localStorage.setItem("score", score.toString());
        //     localStorage.setItem("completed", completed.toString());
        //     localStorage.setItem("emergency", emergency.toString());
        //     localStorage.setItem("explanation", JSON.stringify(explanation));
        // }, [chat, step, score, completed, emergency, explanation]);

        // useEffect(() => {
        //     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
        // }, [chat, isTyping]);

        // const questions = [
        //     "Do you bleed longer after minor cuts?",
        //     "Excess bleeding after dental/surgery?",
        //     "Large bruises easily?",
        //     "Deep muscle swelling?",
        //     "Repeated joint swelling?",
        //     "Blood in urine/stool?",
        //     "Family history of Hemophilia?",
        //     "Heavy menstrual bleeding?",
        //     "Previous clotting factor test?",
        // ];

        // const detect = (input) => {
        //     const t = input.toLowerCase();
        //     if (t.match(/\b(y|yes)\b/)) return "yes";
        //     if (t.match(/\b(n|no)\b/)) return "no";
        //     if (t.includes("sometimes")) return "sometimes";
        //     if (t.includes("often")) return "often";
        //     if (t.includes("never")) return "never";
        //     if (t.includes("not sure")) return "not_sure";
        //     if (t.includes("unknown")) return "unknown";
        //     return "other";
        // };

        // const callAI = async (msg) => {
        //     try {
        //     const res = await fetch("http://localhost:5000/ai", {
        //         method: "POST",
        //         headers: { "Content-Type": "application/json" },
        //         body: JSON.stringify({ message: msg }),
        //     });
        //     const data = await res.json();
        //     return data.reply;
        //     } catch {
        //     return "AI not available.";
        //     }
        // };

        // const calculateScore = (ans, s) => {
        //     let add = 0;
        //     let reason = "";

        //     switch (s) {
        //     case 0:
        //         if (ans === "sometimes") { add = 1; reason = "Occasional prolonged bleeding"; }
        //         if (ans === "often") { add = 2; reason = "Frequent prolonged bleeding"; }
        //         break;
        //     case 1:
        //         if (ans === "yes") { add = 2; reason = "Excess bleeding after procedures"; }
        //         if (ans === "not_sure") { add = 1; reason = "Uncertain bleeding history"; }
        //         break;
        //     case 2:
        //         if (ans === "sometimes") { add = 1; reason = "Moderate bruising tendency"; }
        //         if (ans === "often") { add = 2; reason = "Frequent bruising tendency"; }
        //         break;
        //     case 3:
        //         if (ans === "yes") { add = 2; reason = "Muscle bleeding symptoms"; }
        //         break;
        //     case 4:
        //         if (ans === "yes") { add = 2; reason = "Joint bleeding pattern"; }
        //         break;
        //     case 5:
        //         if (ans === "yes") { add = 2; reason = "Internal bleeding (urine/stool)"; }
        //         break;
        //     case 6:
        //         if (ans === "yes") { add = 2; reason = "Positive family history"; }
        //         if (ans === "unknown") { add = 1; reason = "Uncertain family history"; }
        //         break;
        //     case 7:
        //         if (ans === "yes") { add = 1; reason = "Heavy menstrual bleeding"; }
        //         break;
        //     default:
        //         break;
        //     }

        //     return { add, reason };
        // };

        // const botReply = (text, delay = 800) => {
        //     setIsTyping(true);
        //     setTimeout(() => {
        //     setIsTyping(false);
        //     setChat((c) => [...c, { from: "bot", text }]);
        //     }, delay);
        // };

        // const handleAnswer = async (input) => {
        //     setChat((c) => [...c, { from: "user", text: input }]);
        //     const ans = detect(input);

        //     if (completed) {
        //     setIsTyping(true);
        //     const reply = await callAI(input);
        //     setIsTyping(false);
        //     setChat((c) => [...c, { from: "bot", text: reply }]);
        //     return;
        //     }

        //     if (ans === "other") {
        //     setIsTyping(true);
        //     const reply = await callAI(input);
        //     setIsTyping(false);
        //     setChat((c) => [
        //         ...c,
        //         { from: "bot", text: reply },
        //         { from: "bot", text: "Let's continue the assessment." },
        //         { from: "bot", text: step === -1 ? "Please answer (yes / no)" : questions[step] },
        //     ]);
        //     return;
        //     }

        //     if (step === -1) {
        //     if (ans === "yes") {
        //         setEmergency(true);
        //         botReply("🚨 URGENT MEDICAL ATTENTION REQUIRED");
        //         return;
        //     }
        //     setStep(0);
        //     botReply(questions[0]);
        //     return;
        //     }

        //     const { add, reason } = calculateScore(ans, step);
        //     const newScore = score + add;

        //     if (reason) setExplanation((prev) => [...prev, reason]);
        //     setScore(newScore);

        //     const next = step + 1;

        //     if (next < questions.length) {
        //     setStep(next);
        //     botReply(questions[next]);
        //     } else {
        // const risk =
        //     newScore <= 3 ? "LOW" :
        //     newScore <= 7 ? "MODERATE" : "HIGH";

        // // 🔥 SAVE TO DATABASE (YAHI JAGAH HAI)
        // try {
        //     await api.post("/assessment/save", {
        //     score: newScore,
        //     riskLevel: risk,
        //     answers: explanation, // ya chat / structured answers
        //     explanation,
        //     });
        // } catch (err) {
        //     console.log("SAVE ERROR:", err);
        // }

        // // report save (already tera hai)
        // localStorage.setItem("report", JSON.stringify({
        //     score: newScore,
        //     risk,
        //     explanation
        // }));

        // setCompleted(true);

        // botReply(`✅ Assessment completed.\nRisk Level: ${risk}`);
        // }
        // };

        // const getOptions = () => {
        //     if (step === -1) return ["yes", "no"];
        //     if (step === 0 || step === 2) return ["never", "sometimes", "often"];
        //     if (step === 1) return ["yes", "no", "not sure"];
        //     if (step === 6) return ["yes", "no", "unknown"];
        //     return ["yes", "no"];
        // };

        // return (
        //     <div className="chat-container">
        //     <h2>Hemophilia AI Assistant</h2>

        //     <div className="chat-box">
        //         {chat.map((m, i) => (
        //         <div key={i} className={m.from}>{m.text}</div>
        //         ))}

        //         {isTyping && (
        //         <div className="bot typing-bubble">
        //             <span /><span /><span />
        //         </div>
        //         )}

        //         <div ref={chatEndRef} />
        //     </div>

        //     <input
        //         placeholder="Type here..."
        //         onKeyDown={(e) => {
        //         if (e.key === "Enter") {
        //             const val = e.target.value.trim();
        //             if (val) {
        //             handleAnswer(val);
        //             e.target.value = "";
        //             }
        //         }
        //         }}
        //     />

        //     {!completed && !isTyping && (
        //         <div className="options">
        //         {getOptions().map((opt) => (
        //             <button key={opt} onClick={() => handleAnswer(opt)}>
        //             {opt}
        //             </button>
        //         ))}
        //         </div>
        //     )}

        //     {completed && (
        //         <button onClick={() => navigate("/report")}>
        //         📄 View Report
        //         </button>
        //     )}

        //     <button onClick={() => { localStorage.removeItem("chatHistory");
        // localStorage.removeItem("step");
        // localStorage.removeItem("score");
        // localStorage.removeItem("completed");
        // localStorage.removeItem("emergency");
        // localStorage.removeItem("explanation");
        // localStorage.removeItem("report");

        // // refresh same page
        // window.location.reload(); }}>
        //         🗑 Clear Chat
        //     </button>
        //     </div>
        // );
        // }

//         import { useState, useEffect, useRef } from "react";
//     import { useNavigate } from "react-router-dom";
//     import api from "../apiClient";
//     import "./style.css";

//     export default function Chatbot() {
//     const navigate = useNavigate();
//     const chatEndRef = useRef(null);

//     const [step, setStep] = useState(() => Number(localStorage.getItem("step")) || -1);
//     const [score, setScore] = useState(() => Number(localStorage.getItem("score")) || 0);
//     const [completed, setCompleted] = useState(() => localStorage.getItem("completed") === "true");
//     const [emergency, setEmergency] = useState(() => localStorage.getItem("emergency") === "true");
//     const [isTyping, setIsTyping] = useState(false);

//     // 🔥 NEW: structured answers
//     const [answers, setAnswers] = useState([]);

//     const [explanation, setExplanation] = useState(() => {
//         const saved = localStorage.getItem("explanation");
//         return saved ? JSON.parse(saved) : [];
//     });

//     const [chat, setChat] = useState(() => {
//         const saved = localStorage.getItem("chatHistory");
//         return saved
//         ? JSON.parse(saved)
//         : [
//             {
//                 from: "bot",
//                 text:
//                 "Are you currently experiencing:\n\n- Head injury\n- Severe bleeding\n- Blood in vomit\n- Joint immobility\n\n(yes / no)",
//             },
//             ];
//     });

//     useEffect(() => {
//         localStorage.setItem("chatHistory", JSON.stringify(chat));
//         localStorage.setItem("step", step.toString());
//         localStorage.setItem("score", score.toString());
//         localStorage.setItem("completed", completed.toString());
//         localStorage.setItem("emergency", emergency.toString());
//         localStorage.setItem("explanation", JSON.stringify(explanation));
//     }, [chat, step, score, completed, emergency, explanation]);

//     useEffect(() => {
//         chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, [chat, isTyping]);

//     const questions = [
//         "Do you bleed longer after minor cuts?",
//         "Excess bleeding after dental/surgery?",
//         "Large bruises easily?",
//         "Deep muscle swelling?",
//         "Repeated joint swelling?",
//         "Blood in urine/stool?",
//         "Family history of Hemophilia?",
//         "Heavy menstrual bleeding?",
//         "Previous clotting factor test?",
//     ];

//     const detect = (input) => {
//         const t = input.toLowerCase();
//         if (t.match(/\b(y|yes)\b/)) return "yes";
//         if (t.match(/\b(n|no)\b/)) return "no";
//         if (t.includes("sometimes")) return "sometimes";
//         if (t.includes("often")) return "often";
//         if (t.includes("never")) return "never";
//         if (t.includes("not sure")) return "not_sure";
//         if (t.includes("unknown")) return "unknown";
//         return "other";
//     };

//     const calculateScore = (ans, s) => {
//         let add = 0;
//         let reason = "";

//         switch (s) {
//         case 0:
//             if (ans === "sometimes") { add = 1; reason = "Occasional prolonged bleeding"; }
//             if (ans === "often") { add = 2; reason = "Frequent prolonged bleeding"; }
//             break;
//         case 1:
//             if (ans === "yes") { add = 2; reason = "Excess bleeding after procedures"; }
//             if (ans === "not_sure") { add = 1; reason = "Uncertain bleeding history"; }
//             break;
//         case 2:
//             if (ans === "sometimes") { add = 1; reason = "Moderate bruising tendency"; }
//             if (ans === "often") { add = 2; reason = "Frequent bruising tendency"; }
//             break;
//         case 3:
//             if (ans === "yes") { add = 2; reason = "Muscle bleeding symptoms"; }
//             break;
//         case 4:
//             if (ans === "yes") { add = 2; reason = "Joint bleeding pattern"; }
//             break;
//         case 5:
//             if (ans === "yes") { add = 2; reason = "Internal bleeding (urine/stool)"; }
//             break;
//         case 6:
//             if (ans === "yes") { add = 2; reason = "Positive family history"; }
//             if (ans === "unknown") { add = 1; reason = "Uncertain family history"; }
//             break;
//         case 7:
//             if (ans === "yes") { add = 1; reason = "Heavy menstrual bleeding"; }
//             break;
//         default:
//             break;
//         }

//         return { add, reason };
//     };

//     const botReply = (text) => {
//         setIsTyping(true);
//         setTimeout(() => {
//         setIsTyping(false);
//         setChat((c) => [...c, { from: "bot", text }]);
//         }, 600);
//     };

//     // const handleAnswer = async (input) => {
//     //     setChat((c) => [...c, { from: "user", text: input }]);
//     //     const ans = detect(input);

//     //     if (step >= 0) {
//     //     setAnswers((prev) => [
//     //         ...prev,
//     //         {
//     //         question: questions[step],
//     //         answer: input,
//     //         },
//     //     ]);
//     //     }

//     //     if (step === -1) {
//     //     if (ans === "yes") {
//     //         setEmergency(true);
//     //         botReply("🚨 URGENT MEDICAL ATTENTION REQUIRED");
//     //         return;
//     //     }
//     //     setStep(0);
//     //     botReply(questions[0]);
//     //     return;
//     //     }

//     //     const { add, reason } = calculateScore(ans, step);
//     //     const newScore = score + add;

//     //     if (reason) setExplanation((prev) => [...prev, reason]);
//     //     setScore(newScore);

//     //     const next = step + 1;

//     //     if (next < questions.length) {
//     //     setStep(next);
//     //     botReply(questions[next]);
//     //     } else {
//     //     const risk =
//     //         newScore <= 3 ? "LOW" :
//     //         newScore <= 7 ? "MODERATE" : "HIGH";

//     //     // 🔥 FINAL SAVE
//     //     try {
//     //         await api.post("/assessment/save", {
//     //         score: newScore,
//     //         riskLevel: risk,
//     //         answers,       // ✅ proper structured answers
//     //         explanation,
//     //         });
//     //     } catch (err) {
//     //         console.log("SAVE ERROR:", err);
//     //     }

//     //     localStorage.setItem("report", JSON.stringify({
//     //         score: newScore,
//     //         risk,
//     //         explanation
//     //     }));

//     //     setCompleted(true);
//     //     botReply(`✅ Assessment completed.\nRisk Level: ${risk}`);
//     //     }
//     // };
//     const handleAnswer = async (input) => {
//   setChat((c) => [...c, { from: "user", text: input }]);

//   const ans = detect(input);

//   // 🔥 CASE 1: AFTER COMPLETE → FULL AI CHAT
//   if (completed) {
//     setIsTyping(true);
//     const reply = await callAI(input);
//     setIsTyping(false);
//     setChat((c) => [...c, { from: "bot", text: reply }]);
//     return;
//   }

//   // 🔥 CASE 2: USER ASKING RANDOM QUESTION
//   if (ans === "other") {
//     setIsTyping(true);

//     const reply = await callAI(input);

//     setIsTyping(false);

//     setChat((c) => [
//       ...c,
//       { from: "bot", text: reply },
//       { from: "bot", text: "👉 Let's continue the assessment" },
//       {
//         from: "bot",
//         text:
//           step === -1
//             ? "Please answer (yes / no)"
//             : questions[step],
//       },
//     ]);

//     return; // 🔥 VERY IMPORTANT
//   }

//   // 🔥 NORMAL FLOW START

//   if (step >= 0) {
//     setAnswers((prev) => [
//       ...prev,
//       {
//         question: questions[step],
//         answer: input,
//       },
//     ]);
//   }

//   if (step === -1) {
//     if (ans === "yes") {
//       setEmergency(true);
//       botReply("🚨 URGENT MEDICAL ATTENTION REQUIRED");
//       return;
//     }

//     setStep(0);
//     botReply(questions[0]);
//     return;
//   }

//   const { add, reason } = calculateScore(ans, step);
//   const newScore = score + add;

//   if (reason) setExplanation((prev) => [...prev, reason]);
//   setScore(newScore);

//   const next = step + 1;

//   if (next < questions.length) {
//     setStep(next);
//     botReply(questions[next]);
//   } else {
//     const risk =
//       newScore <= 3 ? "LOW" :
//       newScore <= 7 ? "MODERATE" : "HIGH";

//     try {
//       await api.post("/assessment/save", {
//         score: newScore,
//         riskLevel: risk,
//         answers,
//         explanation,
//       });
//     } catch (err) {
//       console.log("SAVE ERROR:", err);
//     }

//     localStorage.setItem("report", JSON.stringify({
//       score: newScore,
//       risk,
//       explanation
//     }));

//     setCompleted(true);
//     botReply(`✅ Assessment completed.\nRisk Level: ${risk}`);
//   }
// };

//     const getOptions = () => {
//         if (step === -1) return ["yes", "no"];
//         if (step === 0 || step === 2) return ["never", "sometimes", "often"];
//         if (step === 1) return ["yes", "no", "not sure"];
//         if (step === 6) return ["yes", "no", "unknown"];
//         return ["yes", "no"];
//     };

//     return (
//         <div className="chat-container">
//         <h2>Hemophilia AI Assistant</h2>

//         <div className="chat-box">
//             {chat.map((m, i) => (
//             <div key={i} className={m.from}>{m.text}</div>
//             ))}
//             {isTyping && (
//             <div className="bot typing-bubble">
//                 <span /><span /><span />
//             </div>
//             )}
//             <div ref={chatEndRef} />
//         </div>

//         <input
//             placeholder="Type here..."
//             onKeyDown={(e) => {
//             if (e.key === "Enter") {
//                 const val = e.target.value.trim();
//                 if (val) {
//                 handleAnswer(val);
//                 e.target.value = "";
//                 }
//             }
//             }}
//         />

//         {!completed && !isTyping && (
//             <div className="options">
//             {getOptions().map((opt) => (
//                 <button key={opt} onClick={() => handleAnswer(opt)}>
//                 {opt}
//                 </button>
//             ))}
//             </div>
//         )}

//         {completed && (
//             <button onClick={() => navigate("/report")}>
//             📄 View Report
//             </button>
//         )}

//         <button onClick={() => {
//             localStorage.removeItem("chatHistory");
//             localStorage.removeItem("step");
//             localStorage.removeItem("score");
//             localStorage.removeItem("completed");
//             localStorage.removeItem("emergency");
//             localStorage.removeItem("explanation");
//             localStorage.removeItem("report");
//             window.location.reload();
//         }}>
//             🗑 Clear Chat
//         </button>
//         </div>
//     );
//     }

// import { useState, useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../apiClient";
// import "./style.css";

// export default function Chatbot() {
//   const navigate = useNavigate();
//   const chatEndRef = useRef(null);

//   const [step, setStep] = useState(() => Number(localStorage.getItem("step")) || -1);
//   const [score, setScore] = useState(() => Number(localStorage.getItem("score")) || 0);
//   const [completed, setCompleted] = useState(() => localStorage.getItem("completed") === "true");
//   const [emergency, setEmergency] = useState(() => localStorage.getItem("emergency") === "true");
//   const [isTyping, setIsTyping] = useState(false);

//   const [answers, setAnswers] = useState([]);

//   const [explanation, setExplanation] = useState(() => {
//     const saved = localStorage.getItem("explanation");
//     return saved ? JSON.parse(saved) : [];
//   });

//   const [chat, setChat] = useState(() => {
//     const saved = localStorage.getItem("chatHistory");
//     return saved
//       ? JSON.parse(saved)
//       : [
//           {
//             from: "bot",
//             text:
//               "Are you currently experiencing:\n\n- Head injury\n- Severe bleeding\n- Blood in vomit\n- Joint immobility\n\n(yes / no)",
//           },
//         ];
//   });

//   useEffect(() => {
//     localStorage.setItem("chatHistory", JSON.stringify(chat));
//     localStorage.setItem("step", step.toString());
//     localStorage.setItem("score", score.toString());
//     localStorage.setItem("completed", completed.toString());
//     localStorage.setItem("emergency", emergency.toString());
//     localStorage.setItem("explanation", JSON.stringify(explanation));
//   }, [chat, step, score, completed, emergency, explanation]);

//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [chat, isTyping]);

//   const questions = [
//     "Do you bleed longer after minor cuts?",
//     "Excess bleeding after dental/surgery?",
//     "Large bruises easily?",
//     "Deep muscle swelling?",
//     "Repeated joint swelling?",
//     "Blood in urine/stool?",
//     "Family history of Hemophilia?",
//     "Heavy menstrual bleeding?",
//     "Previous clotting factor test?",
//   ];

//   const detect = (input) => {
//     const t = input.toLowerCase();
//     if (t.match(/\b(y|yes)\b/)) return "yes";
//     if (t.match(/\b(n|no)\b/)) return "no";
//     if (t.includes("sometimes")) return "sometimes";
//     if (t.includes("often")) return "often";
//     if (t.includes("never")) return "never";
//     if (t.includes("not sure")) return "not_sure";
//     if (t.includes("unknown")) return "unknown";
//     return "other";
//   };

//   // 🔥 AI FUNCTION
//   const callAI = async (msg) => {
//     try {
//       const res = await fetch("http://localhost:5000/ai", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ message: msg }),
//       });
//       const data = await res.json();
//       return data.reply;
//     } catch {
//       return "Sorry, AI not available.";
//     }
//   };

//   const calculateScore = (ans, s) => {
//     let add = 0;
//     let reason = "";

//     switch (s) {
//       case 0:
//         if (ans === "sometimes") { add = 1; reason = "Occasional prolonged bleeding"; }
//         if (ans === "often") { add = 2; reason = "Frequent prolonged bleeding"; }
//         break;
//       case 1:
//         if (ans === "yes") { add = 2; reason = "Excess bleeding after procedures"; }
//         if (ans === "not_sure") { add = 1; reason = "Uncertain bleeding history"; }
//         break;
//       case 2:
//         if (ans === "sometimes") { add = 1; reason = "Moderate bruising tendency"; }
//         if (ans === "often") { add = 2; reason = "Frequent bruising tendency"; }
//         break;
//       case 3:
//         if (ans === "yes") { add = 2; reason = "Muscle bleeding symptoms"; }
//         break;
//       case 4:
//         if (ans === "yes") { add = 2; reason = "Joint bleeding pattern"; }
//         break;
//       case 5:
//         if (ans === "yes") { add = 2; reason = "Internal bleeding"; }
//         break;
//       case 6:
//         if (ans === "yes") { add = 2; reason = "Family history positive"; }
//         if (ans === "unknown") { add = 1; reason = "Uncertain family history"; }
//         break;
//       case 7:
//         if (ans === "yes") { add = 1; reason = "Heavy menstrual bleeding"; }
//         break;
//     }

//     return { add, reason };
//   };

//   const botReply = (text) => {
//     setIsTyping(true);
//     setTimeout(() => {
//       setIsTyping(false);
//       setChat((c) => [...c, { from: "bot", text }]);
//     }, 600);
//   };

//   const handleAnswer = async (input) => {
//     setChat((c) => [...c, { from: "user", text: input }]);
//     const ans = detect(input);

//     // ✅ AFTER COMPLETE → AI MODE
//     if (completed) {
//       setIsTyping(true);
//       const reply = await callAI(input);
//       setIsTyping(false);
//       setChat((c) => [...c, { from: "bot", text: reply }]);
//       return;
//     }

//     // ✅ RANDOM QUESTION
//     if (ans === "other") {
//       setIsTyping(true);
//       const reply = await callAI(input);
//       setIsTyping(false);

//       setChat((c) => [
//         ...c,
//         { from: "bot", text: reply },
//         { from: "bot", text: "👉 Let's continue the assessment" },
//         {
//           from: "bot",
//           text: step === -1 ? "Please answer (yes / no)" : questions[step],
//         },
//       ]);

//       return;
//     }

//     // ✅ SAVE ANSWER
//     if (step >= 0) {
//       setAnswers((prev) => [
//         ...prev,
//         { question: questions[step], answer: input },
//       ]);
//     }

//     // 🚨 EMERGENCY
//     if (step === -1) {
//       if (ans === "yes") {
//         setEmergency(true);
//         botReply("🚨 URGENT MEDICAL ATTENTION REQUIRED");
//         return;
//       }
//       setStep(0);
//       botReply(questions[0]);
//       return;
//     }

//     const { add, reason } = calculateScore(ans, step);
//     const newScore = score + add;

//     if (reason) setExplanation((prev) => [...prev, reason]);
//     setScore(newScore);

//     const next = step + 1;

//     if (next < questions.length) {
//       setStep(next);
//       botReply(questions[next]);
//     } else {
//       const risk =
//         newScore <= 3 ? "LOW" :
//         newScore <= 7 ? "MODERATE" : "HIGH";

//       try {
//         await api.post("/assessment/save", {
//           score: newScore,
//           riskLevel: risk,
//           answers,
//           explanation,
//         });
//       } catch (err) {
//         console.log("SAVE ERROR:", err);
//       }

//       localStorage.setItem("report", JSON.stringify({
//         score: newScore,
//         risk,
//         explanation,
//       }));

//       setCompleted(true);
//       botReply(`✅ Assessment completed.\nRisk Level: ${risk}`);
//     }
//   };

//   const getOptions = () => {
//     if (step === -1) return ["yes", "no"];
//     if (step === 0 || step === 2) return ["never", "sometimes", "often"];
//     if (step === 1) return ["yes", "no", "not sure"];
//     if (step === 6) return ["yes", "no", "unknown"];
//     return ["yes", "no"];
//   };

//   return (
//     <div className="chat-container">
//       <h2>Hemophilia AI Assistant</h2>

//       <div className="chat-box">
//         {chat.map((m, i) => (
//           <div key={i} className={m.from}>{m.text}</div>
//         ))}
//         {isTyping && (
//           <div className="bot typing-bubble">
//             <span /><span /><span />
//           </div>
//         )}
//         <div ref={chatEndRef} />
//       </div>

//       <input
//         placeholder="Type here..."
//         onKeyDown={(e) => {
//           if (e.key === "Enter") {
//             const val = e.target.value.trim();
//             if (val) {
//               handleAnswer(val);
//               e.target.value = "";
//             }
//           }
//         }}
//       />

//       {!completed && !isTyping && (
//         <div className="options">
//           {getOptions().map((opt) => (
//             <button key={opt} onClick={() => handleAnswer(opt)}>
//               {opt}
//             </button>
//           ))}
//         </div>
//       )}

//       {completed && (
//         <button onClick={() => navigate("/report")}>
//           📄 View Report
//         </button>
//       )}

//       <button onClick={() => {
//         localStorage.removeItem("chatHistory");
//             localStorage.removeItem("step");
//             localStorage.removeItem("score");
//             localStorage.removeItem("completed");
//             localStorage.removeItem("emergency");
//             localStorage.removeItem("explanation");
//             localStorage.removeItem("report");
//         window.location.reload();
//       }}>
//         🗑 Clear Chat
//       </button>
//     </div>
//   );
// }

import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import api from "../apiClient";
import "./style.css";

export default function Chatbot() {
  const navigate = useNavigate();
  const chatEndRef = useRef(null);

  const [step, setStep] = useState(() => Number(localStorage.getItem("step")) || -1);
  const [score, setScore] = useState(() => Number(localStorage.getItem("score")) || 0);
  const [completed, setCompleted] = useState(() => localStorage.getItem("completed") === "true");
  const [emergency, setEmergency] = useState(() => localStorage.getItem("emergency") === "true");
  const [isTyping, setIsTyping] = useState(false);

  const [answers, setAnswers] = useState([]);

  const [explanation, setExplanation] = useState(() => {
    const saved = localStorage.getItem("explanation");
    return saved ? JSON.parse(saved) : [];
  });

  const [chat, setChat] = useState(() => {
    const saved = localStorage.getItem("chatHistory");
    return saved
      ? JSON.parse(saved)
      : [
          {
            from: "bot",
            text:
              "Are you currently experiencing:\n\n- Head injury\n- Severe bleeding\n- Blood in vomit\n- Joint immobility\n\n(yes / no)",
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem("chatHistory", JSON.stringify(chat));
    localStorage.setItem("step", step.toString());
    localStorage.setItem("score", score.toString());
    localStorage.setItem("completed", completed.toString());
    localStorage.setItem("emergency", emergency.toString());
    localStorage.setItem("explanation", JSON.stringify(explanation));
  }, [chat, step, score, completed, emergency, explanation]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, isTyping]);

  const questions = [
    "Do you bleed longer after minor cuts?",
    "Excess bleeding after dental/surgery?",
    "Large bruises easily?",
    "Deep muscle swelling?",
    "Repeated joint swelling?",
    "Blood in urine/stool?",
    "Family history of Hemophilia?",
    "Heavy menstrual bleeding?",
    "Previous clotting factor test?",
  ];

  const detect = (input) => {
    const t = input.toLowerCase();
    if (t.match(/\b(y|yes)\b/)) return "yes";
    if (t.match(/\b(n|no)\b/)) return "no";
    if (t.includes("sometimes")) return "sometimes";
    if (t.includes("often")) return "often";
    if (t.includes("never")) return "never";
    if (t.includes("not sure")) return "not_sure";
    if (t.includes("unknown")) return "unknown";
    return "other";
  };

  // 🔥 AI FUNCTION
  const callAI = async (msg) => {
    try {
      const res = await fetch("http://localhost:5000/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg }),
      });
      const data = await res.json();
      return data.reply;
    } catch {
      return "Sorry, AI not available.";
    }
  };

  const calculateScore = (ans, s) => {
    let add = 0;
    let reason = "";

    switch (s) {
      case 0:
        if (ans === "sometimes") { add = 1; reason = "Occasional prolonged bleeding"; }
        if (ans === "often") { add = 2; reason = "Frequent prolonged bleeding"; }
        break;
      case 1:
        if (ans === "yes") { add = 2; reason = "Excess bleeding after procedures"; }
        if (ans === "not_sure") { add = 1; reason = "Uncertain bleeding history"; }
        break;
      case 2:
        if (ans === "sometimes") { add = 1; reason = "Moderate bruising tendency"; }
        if (ans === "often") { add = 2; reason = "Frequent bruising tendency"; }
        break;
      case 3:
        if (ans === "yes") { add = 2; reason = "Muscle bleeding symptoms"; }
        break;
      case 4:
        if (ans === "yes") { add = 2; reason = "Joint bleeding pattern"; }
        break;
      case 5:
        if (ans === "yes") { add = 2; reason = "Internal bleeding"; }
        break;
      case 6:
        if (ans === "yes") { add = 2; reason = "Family history positive"; }
        if (ans === "unknown") { add = 1; reason = "Uncertain family history"; }
        break;
      case 7:
        if (ans === "yes") { add = 1; reason = "Heavy menstrual bleeding"; }
        break;
    }

    return { add, reason };
  };

  const botReply = (text) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setChat((c) => [...c, { from: "bot", text }]);
    }, 600);
  };

  const handleAnswer = async (input) => {
    setChat((c) => [...c, { from: "user", text: input }]);
    const ans = detect(input);

    // ✅ AFTER COMPLETE → AI MODE
    if (completed) {
      setIsTyping(true);
      const reply = await callAI(input);
      setIsTyping(false);
      setChat((c) => [...c, { from: "bot", text: reply }]);
      return;
    }

    // ✅ RANDOM QUESTION
    if (ans === "other") {
      setIsTyping(true);
      const reply = await callAI(input);
      setIsTyping(false);

      setChat((c) => [
        ...c,
        { from: "bot", text: reply },
        { from: "bot", text: "👉 Let's continue the assessment" },
        {
          from: "bot",
          text: step === -1 ? "Please answer (yes / no)" : questions[step],
        },
      ]);

      return;
    }

    // ✅ SAVE ANSWER
    if (step >= 0) {
      setAnswers((prev) => [
        ...prev,
        { question: questions[step], answer: input },
      ]);
    }

    // 🚨 EMERGENCY
    if (step === -1) {
      if (ans === "yes") {
        setEmergency(true);
        botReply("🚨 URGENT MEDICAL ATTENTION REQUIRED");
        return;
      }
      setStep(0);
      botReply(questions[0]);
      return;
    }

    const { add, reason } = calculateScore(ans, step);
    const newScore = score + add;

    if (reason) setExplanation((prev) => [...prev, reason]);
    setScore(newScore);

    const next = step + 1;

    if (next < questions.length) {
      setStep(next);
      botReply(questions[next]);
    } else {
      const risk =
        newScore <= 3 ? "LOW" :
        newScore <= 7 ? "MODERATE" : "HIGH";

      try {
        await api.post("/assessment/save", {
          score: newScore,
          riskLevel: risk,
          answers,
          explanation,
        });
      } catch (err) {
        console.log("SAVE ERROR:", err);
      }

      localStorage.setItem("report", JSON.stringify({
        score: newScore,
        risk,
        explanation,
      }));

      setCompleted(true);
      botReply(`✅ Assessment completed.\n## Risk Level: ${risk}`);
    }
  };

  const getOptions = () => {
    if (step === -1) return ["yes", "no"];
    if (step === 0 || step === 2) return ["never", "sometimes", "often"];
    if (step === 1) return ["yes", "no", "not sure"];
    if (step === 6) return ["yes", "no", "unknown"];
    return ["yes", "no"];
  };

  return (
    <div className="chat-container">
      <h2>Hemophilia AI Assistant</h2>

      <div className="chat-box">
        {chat.map((m, i) => (
          <div key={i} className={m.from}>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {m.text}
            </ReactMarkdown>
          </div>
        ))}

        {isTyping && (
          <div className="bot typing-bubble">
            <span /><span /><span />
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      <input
        placeholder="Type here..."
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            const val = e.target.value.trim();
            if (val) {
              handleAnswer(val);
              e.target.value = "";
            }
          }
        }}
      />

      {!completed && !isTyping && (
        <div className="options">
          {getOptions().map((opt) => (
            <button key={opt} onClick={() => handleAnswer(opt)}>
              {opt}
            </button>
          ))}
        </div>
      )}

      {completed && (
        <button onClick={() => navigate("/report")}>
          📄 View Report
        </button>
      )}

      <button onClick={() => {
        localStorage.removeItem("chatHistory");
        localStorage.removeItem("step");
        localStorage.removeItem("score");
        localStorage.removeItem("completed");
        localStorage.removeItem("emergency");
        localStorage.removeItem("explanation");
        localStorage.removeItem("report");
        window.location.reload();
      }}>
        🗑 Clear Chat
      </button>
    </div>
  );
}