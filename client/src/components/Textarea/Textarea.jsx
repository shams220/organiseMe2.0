import "./Textarea.css";

const Textarea = ({ label, name, error, ...rest }) => {
  return (
    <div className="textarea-group">
      <label htmlFor={name}>{label}</label>
      <textarea id={name} name={name} rows="4" {...rest}></textarea>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
};

export default Textarea;
