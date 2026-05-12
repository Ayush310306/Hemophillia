        // import { useNavigate } from "react-router-dom";
        // import jsPDF from "jspdf";
        // import html2canvas from "html2canvas";

        // export default function Report() {
        // const navigate = useNavigate();
        // const data = JSON.parse(localStorage.getItem("report") || "{}");

        // const downloadPDF = async () => {
        //     const element = document.getElementById("report-content");

        //     if (!element) return;

        //     const canvas = await html2canvas(element);
        //     const imgData = canvas.toDataURL("image/png");

        //     const pdf = new jsPDF();
        //     pdf.addImage(imgData, "PNG", 10, 10, 180, 0);
        //     pdf.save("Hemophilia_Report.pdf");
        // };

        // return (
        //     <div style={{ padding: "20px" }}>
        //     <div id="report-content">
        //         <h1>🧾 Hemophilia Report</h1>

        //         <h2>Risk Level: {data.risk}</h2>
        //         <p>Score: {data.score}</p>

        //         <h3>🔍 Explanation:</h3>
        //         <ul>
        //         {data.explanation?.map((e: string, i: number) => (
        //             <li key={i}>{e}</li>
        //         ))}
        //         </ul>

        //         <p style={{ marginTop: "20px", fontSize: "12px" }}>
        //         ⚠️ This is a screening tool, not a diagnosis. Please consult a doctor.
        //         </p>
        //     </div>

        //     <br />

        //     <button onClick={downloadPDF}>
        //         📥 Download Report (PDF)
        //     </button>

        //     <button onClick={() => navigate("/")}>
        //         🔙 Back to Chat
        //     </button>
        //     </div>
        // );
        // }
        import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Report() {
  const navigate = useNavigate();

  const data = JSON.parse(localStorage.getItem("report") || "{}");

  // ✅ NEW: profile data
  const profile = JSON.parse(localStorage.getItem("profile") || "{}");

  const downloadPDF = async () => {
    const element = document.getElementById("report-content");

    if (!element) return;

    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF();
    pdf.addImage(imgData, "PNG", 10, 10, 180, 0);
    pdf.save("Hemophilia_Report.pdf");
  };

  return (
    <div style={{ padding: "20px" }}>
      <div id="report-content">

        <h1>🧾 Hemophilia Report</h1>

        {/* ✅ NEW: USER INFO */}
        <p><strong>Name:</strong> {profile.fullName || "N/A"}</p>
        <p><strong>Patient ID:</strong> {profile.patientId || "N/A"}</p>

        <hr />

        <h2>Risk Level: {data.risk}</h2>
        <p>Score: {data.score}</p>

        <h3>🔍 Explanation:</h3>
        <ul>
          {data.explanation?.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>

        <p style={{ marginTop: "20px", fontSize: "12px" }}>
          ⚠️ This is a screening tool, not a diagnosis. Please consult a doctor.
        </p>
      </div>

      <br />

      <button onClick={downloadPDF}>
        📥 Download Report (PDF)
      </button>

      <button onClick={() => navigate("/chatbbot")}>
        🔙 Back to Chat
      </button>
    </div>
  );
}