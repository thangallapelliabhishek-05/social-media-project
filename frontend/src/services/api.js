import axios from "axios";

const API = axios.create({
  baseURL: "https://social-media-project-6h7j.onrender.com",
});

export default API;