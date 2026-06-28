import { useState } from "react";
import "./PasswordInput.css";

const PasswordInput = ({ label, name, error, ...rest }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="password-group">
      <label htmlFor={name}>{label}</label>
      <div className="password-field">
        <input
          id={name}
          name={name}
          type={showPassword ? "text" : "password"}
          {...rest}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? "Hide" : "Show"}
        </button>
      </div>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
};

export default PasswordInput;
