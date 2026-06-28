import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../../components/AuthCard/AuthCard";
import Button from "../../components/Button/Button";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import FormContainer from "../../components/FormContainer/FormContainer";
import Input from "../../components/Input/Input";
import PasswordInput from "../../components/PasswordInput/PasswordInput";
import { useAuth } from "../../hooks/useAuth";
import { registerSchema } from "../../utils/authValidation";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const { registerUser } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
    setErrors({ ...errors, [event.target.name]: "" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setApiError("");
    setLoading(true);

    try {
      await registerSchema.validate(formData, { abortEarly: false });
      await registerUser(formData);
      navigate("/login");
    } catch (error) {
      if (error.inner) {
        const validationErrors = {};
        error.inner.forEach((item) => {
          validationErrors[item.path] = item.message;
        });
        setErrors(validationErrors);
      } else {
        setApiError(error.response?.data?.message || "Register failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormContainer>
      <AuthCard
        title="Create account"
        subtitle="Start with a secure account for your tasks."
      >
        <form className="auth-form" onSubmit={handleSubmit}>
          <ErrorMessage message={apiError} />
          <Input
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
          />
          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />
          <PasswordInput
            label="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
          />
          <PasswordInput
            label="Confirm Password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />
          <Button type="submit" loading={loading}>
            Register
          </Button>
          <p className="auth-footer">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </AuthCard>
    </FormContainer>
  );
};

export default Register;
