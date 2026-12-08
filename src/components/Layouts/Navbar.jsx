import { useLogin } from "../../hooks/useLogin";
import Button from "../Elements/Button";

const Navbar = () => {
  const email = useLogin();

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="flex w-full h-20 bg-blue-600 justify-between items-center px-10">
      <h1 className="text-4xl font-bold text-white">Welcome</h1>
      <div className="flex gap-5 items-center">
        <p className="text-xl text-white">{email}</p>
        <Button
          onClick={handleLogout}
          classname="bg-black text-white hover:bg-gray-600 active:bg-slate-400"
        >
          Logout
        </Button>
      </div>
    </div>
  );
};

export default Navbar;
