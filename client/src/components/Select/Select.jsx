import "./Select.css";

const Select = ({ label, name, error, children, ...rest }) => {
  return (
    <div className="select-group">
      <label htmlFor={name}>{label}</label>
      <select id={name} name={name} {...rest}>
        {children}
      </select>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
};

export default Select;
