// import { useEffect, useState } from "react";
// import {
//   getColleges,
//   createCollege,
//   updateCollege,
//   deleteCollege
// } from "../../services/collegeService";

// import CollegeForm from "./CollegeForm";
// import CollegeTable from "./CollegeTable";
// import "./Colleges.css";

// function Colleges() {
//   const [colleges, setColleges] = useState([]);
//   const [selectedCollege, setSelectedCollege] = useState(null);

//   const fetchColleges = async () => {
//     const res = await getColleges();
//     setColleges(res.data);
//   };

//   useEffect(() => {
//     fetchColleges();
//   }, []);

//   const handleSubmit = async (data) => {
//     if (selectedCollege) {
//       await updateCollege(selectedCollege.collegeId, data);
//     } else {
//       await createCollege(data);
//     }

//     setSelectedCollege(null);
//     fetchColleges();
//   };

//   const handleDelete = async (id) => {
//     await deleteCollege(id);
//     fetchColleges();
//   };

//   return (
//     <div className="college-container">
//       <h2 className="college-title">Colleges</h2>

//       <div className="college-content">
//         <CollegeForm
//           onSubmit={handleSubmit}
//           selectedCollege={selectedCollege}
//           clearSelection={() => setSelectedCollege(null)}
//         />

//         <CollegeTable
//           colleges={colleges}
//           onEdit={setSelectedCollege}
//           onDelete={handleDelete}
//         />
//       </div>
//     </div>
//   );
// }

// export default Colleges;




import { useEffect, useState } from "react";
import {
  getColleges,
  createCollege,
  updateCollege,
  deleteCollege
} from "../../services/collegeService";

import CollegeForm from "./CollegeForm";
import CollegeTable from "./CollegeTable";
import "./Colleges.css";

function Colleges() {
  const [colleges, setColleges] = useState([]);
  const [selectedCollege, setSelectedCollege] = useState(null);

  // Fetch colleges from API
  const fetchColleges = async () => {
    try {
      const res = await getColleges();
      setColleges(res.data);
    } catch (err) {
      console.error("Error fetching colleges:", err);
    }
  };

  useEffect(() => {
    fetchColleges();
  }, []);

  // Handle form submit (create or update)
  const handleSubmit = async (data) => {
    try {
      if (selectedCollege) {
        await updateCollege(selectedCollege.collegeId, data);
      } else {
        await createCollege(data);
      }
      setSelectedCollege(null);
      fetchColleges();
    } catch (err) {
      console.error("Error saving college:", err);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await deleteCollege(id);
      fetchColleges();
    } catch (err) {
      console.error("Error deleting college:", err);
    }
  };

  return (
    <div className="college-container">
      <h2 className="college-title">Colleges</h2>

      <div className="college-content">
        {/* Form for adding/updating colleges */}
        <CollegeForm
          onSubmit={handleSubmit}
          selectedCollege={selectedCollege}
          clearSelection={() => setSelectedCollege(null)}
        />

        {/* Table for listing colleges */}
        <CollegeTable
          colleges={colleges}
          onEdit={setSelectedCollege}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default Colleges;
