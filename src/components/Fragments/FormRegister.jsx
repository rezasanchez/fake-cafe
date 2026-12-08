import Button from "../Elements/Button";
import InputForm from "../Elements/Input";

const FormRegister = () => {
  return (
    <form action="">
      <InputForm
        label="Username"
        type="text"
        name="username"
        placeholder="Jhon Doe"
      />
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
      <InputForm
        label="Confirm Password"
        type="password"
        name="confirmPassword"
        placeholder="******"
      />
      <Button classname="bg-blue-600 text-white hover:bg-blue-800 active:bg-blue-400 w-full">
        Register
      </Button>
    </form>
  );
};

export default FormRegister;
