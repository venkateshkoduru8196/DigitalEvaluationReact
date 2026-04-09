import API from "../api/axios";

// GET ALL
export const getColleges = () => API.get("/Colleges");

// GET BY ID
export const getCollegeById = (id) => API.get(`/Colleges/${id}`);

// CREATE
export const createCollege = (data) => API.post("/Colleges", data);

// UPDATE
export const updateCollege = (id, data) => API.put(`/Colleges/${id}`, data);

// DELETE
export const deleteCollege = (id) => API.delete(`/Colleges/${id}`);