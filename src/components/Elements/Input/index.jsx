import Input from "./Input";
import Label from "./Label";

const InputForm = (props) => {
  const { label, name, type, placeholder } = props;

  return (
    <div className="mb-3 flex flex-col">
      <Label htmlFor={name}>{label}</Label>
      <Input type={type} id={name} name={name} placeholder={placeholder} />
    </div>
  );
};

export default InputForm;
