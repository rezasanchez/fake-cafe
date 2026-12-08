import { Link } from "react-router-dom";

const AuthLayout = (props) => {
  const { children, title, type } = props;

  return (
    <div className="w-full h-screen flex flex-col justify-center items-center">
      <h1 className="mb-20 text-4xl lg:text-6xl font-bold text-blue-600">
        Welcome to WPU Cafe
      </h1>

      <div className="w-full max-w-md bg-sky-50 p-6 rounded-md shadow-md">
        <h1 className="text-4xl font-bold text-blue-600 mb-2">{title}</h1>
        <p className="text-lg text-slate-600 mb-3">Enter please your details</p>
        {children}
        <Navigation type={type} />
      </div>
    </div>
  );
};

const Navigation = ({ type }) => {
  if (type === "login") {
    return (
      <p className="text-center">
        Don't have an account ?{" "}
        <Link to={"/register"} className="text-blue-600 font-semibold">
          Register
        </Link>
      </p>
    );
  } else {
    return (
      <p className="text-center">
        Already have an account ?{" "}
        <Link to={"/"} className="text-blue-600 font-semibold">
          Login
        </Link>
      </p>
    );
  }
};

export default AuthLayout;
