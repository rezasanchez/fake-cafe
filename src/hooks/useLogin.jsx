import { useEffect, useState } from "react";
import { getName } from "../services/auth.service";

export const useLogin = () => {
  const [email, setEmail] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setEmail(getName(token));
    } else {
      window.location.href = "/";
    }
  }, []);

  return email;
};
