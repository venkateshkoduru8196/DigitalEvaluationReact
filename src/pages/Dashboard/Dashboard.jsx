// import { useEffect, useState } from "react";
// import API from "../../api/axios";
// import { useAuth } from "../../context/AuthContext";
// import { uploadExcel } from "../../services/excelService";
// import "./Dashboard.css";

// function Dashboard() {
//   const [message, setMessage] = useState("");
//   const [file, setFile] = useState(null);
//   const [uploadResult, setUploadResult] = useState("");
//   const { logout } = useAuth();

//   useEffect(() => {
//     API.get("/Secured")
//       .then(res => setMessage(res.data))
//       .catch(() => setMessage("Unauthorized"));
//   }, []);

//   const handleFileChange = (e) => setFile(e.target.files[0]);

//   const handleUpload = async () => {
//     if (!file) {
//       alert("Please select an Excel file first.");
//       return;
//     }
//     try {
//       const response = await uploadExcel(file);
//       setUploadResult(response);
//     } catch (err) {
//       setUploadResult("Upload failed. Check console for details.");
//     }
//   };

//   return (
//     <div className="dashboard-container">
//       <div className="dashboard-header">
//         <h1>Digital Evaluation Dashboard</h1>
//         <button className="logout-btn" onClick={logout}>
//           Logout
//         </button>
//       </div>

//       <div className="dashboard-grid">
//         <div className="dashboard-card">
//           <h2>Welcome</h2>
//           <p>{message}</p>
//         </div>

//         <div className="dashboard-card">
//           <h2>Upload Students Excel</h2>
//           <input 
//             type="file" 
//             accept=".xlsx" 
//             className="file-input" 
//             onChange={handleFileChange} 
//           />
//           <button className="primary-btn" onClick={handleUpload}>
//             Upload
//           </button>
//           {uploadResult && <p className="upload-result">{uploadResult}</p>}
//         </div>

//         <div className="dashboard-card">
//           <h2>Colleges</h2>
//           <p>Manage college records here.</p>
//           <button className="secondary-btn">View Colleges</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;







import { useEffect, useState } from "react";
import API from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import { uploadExcel } from "../../services/excelService";
import { useNavigate } from "react-router-dom";   // 👈 import navigation
import "./Dashboard.css";

function Dashboard() {
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [uploadResult, setUploadResult] = useState("");
  const { logout } = useAuth();
  const navigate = useNavigate();   // 👈 hook

  useEffect(() => {
    API.get("/Secured")
      .then(res => setMessage(res.data))
      .catch(() => setMessage("Unauthorized"));
  }, []);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) {
      alert("Please select an Excel file first.");
      return;
    }
    try {
      const response = await uploadExcel(file);
      setUploadResult(response);
    } catch (err) {
      setUploadResult("Upload failed. Check console for details.");
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Digital Evaluation Dashboard</h1>
        <button className="logout-btn" onClick={() => navigate("/Login")}>
          Logout
        </button>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>Welcome</h2>
          <p>{message}</p>
        </div>

        <div className="dashboard-card">
          <h2>Upload Students Excel</h2>
          <input 
            type="file" 
            accept=".xlsx" 
            className="file-input" 
            onChange={handleFileChange} 
          />
          <button className="primary-btn" onClick={handleUpload}>
            Upload
          </button>
          {uploadResult && <p className="upload-result">{uploadResult}</p>}
        </div>

        <div className="dashboard-card">
          <h2>Colleges</h2>
          <p>Manage college records here.</p>
          <button 
            className="secondary-btn" 
            onClick={() => navigate("/colleges")}   // 👈 navigate to Colleges
          >
            View Colleges
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

