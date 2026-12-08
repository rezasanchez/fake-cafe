import Button from "../Elements/Button";
import InputForm from "../Elements/Input";
import { login } from "../../services/auth.service";
import { useState } from "react";

const FormLogin = () => {
  const [loginFailed, setLoginFailed] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();

    const data = {
      email: event.target.email.value,
      password: event.target.password.value,
    };

    login(data, (status, res) => {
      if (status) {
        localStorage.setItem("token", res);
        window.location.href = "/products";
      } else {
        setLoginFailed(res.response.data.error);
        console.log(res.response.data.error);
      }
    });
  };

  return (
    <form onSubmit={handleLogin}>
      <InputForm
        label="Email"
        type="email"
        name="email"
        placeholder="example@mail.com"
      />
      <InputForm
        label="Password"
        type="password"
        name="password"
        placeholder="******"
      />
      <Button
        type="submit"
        classname="bg-blue-600 text-white hover:bg-blue-800 active:bg-blue-400 w-full"
      >
        Login
      </Button>
      {loginFailed && (
        <p className="text-red-500 my-5 text-center">{loginFailed}</p>
      )}
    </form>
  );
};

export default FormLogin;
