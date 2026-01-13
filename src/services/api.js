import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000"
});

export const getLogs = () => API.get("/auth/logs");
export const generateOTP = (data) => API.post("/auth/generate-otp", data);
export const verifyOTP = (data) => API.post("/auth/verify-otp", data);
export const deleteLog = (id) => API.delete(`/auth/${id}`);