import axios from "axios";
import { jwtDecode } from "jwt-decode";

export const login = (data, callback) => {
  axios
    .post("https://wpu-cafe.vercel.app/api/auth/login", data)
    .then((res) => {
      callback(true, res.data.token);
    })
    .catch((error) => {
      callback(false, error);
    });
};

export const getName = (token) => {
  const decoded = jwtDecode(token);
  return decoded.email;
};
