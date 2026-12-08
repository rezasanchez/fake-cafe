const Label = (props) => {
  const { children, htmlFor } = props;

  return (
    <label className="text-xl font-bold text-slate-700" htmlFor={htmlFor}>
      {children}
    </label>
  );
};

export default Label;
