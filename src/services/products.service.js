import axios from "axios";

export const getProduct = (callback) => {
  axios
    .get("https://wpu-cafe.vercel.app/api/menu")
    .then((res) => {
      callback(res.data.data);
    })
    .catch((error) => {
      console.log(error);
    });
};
