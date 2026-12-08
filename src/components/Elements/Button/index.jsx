const Button = (props) => {
  const {
    children,
    type = "Button",
    onClick = () => {},
    classname = "bg-black text-white",
  } = props;

  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-3 py-2 rounded-md my-3 ${classname}`}
    >
      {children}
    </button>
  );
};

export default Button;
