import axios from "./axios";

const loginAdmin = (data) => {
  return axios.post("/auth/login", data, {
    withCredentials: true, 
  });
};

export { loginAdmin }