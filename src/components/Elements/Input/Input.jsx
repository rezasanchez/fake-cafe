const Input = (props) => {
  const { type, id, name, placeholder } = props;

  return (
    <input
      type={type}
      id={id}
      name={name}
      placeholder={placeholder}
      className="px-3 py-2 bg-white mt-2 rounded-md border border-blue-600 focus:outline-none focus:ring focus:ring-blue-600 placeholder:opacity-50"
    />
  );
};

export default Input;
