import "./Input.css";

const Input = ({ label, name, error, ...rest }) => {
  return (
    <div className="input-group">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} {...rest} />
      {error && <p className="field-error">{error}</p>}
    </div>
  );
};

export default Input;
