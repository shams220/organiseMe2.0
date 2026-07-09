import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../../components/AuthCard/AuthCard";
import Button from "../../components/Button/Button";
import ErrorMessage from "../../components/ErrorMessage/ErrorMessage";
import FormContainer from "../../components/FormContainer/FormContainer";
import Input from "../../components/Input/Input";
import PasswordInput from "../../components/PasswordInput/PasswordInput";
import { useAuth } from "../../hooks/useAuth";
import { loginSchema } from "../../utils/authValidation";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const { loginUser } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
      await loginSchema.validate(formData, { abortEarly: false });
      await loginUser(formData);
      navigate("/");
    } catch (error) {
      if (error.inner) {
        const validationErrors = {};
        error.inner.forEach((item) => {
          validationErrors[item.path] = item.message;
        });
        setErrors(validationErrors);
      } else {
        setApiError(error.response?.data?.message || "Login failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormContainer>
      <AuthCard
        title="Welcome back"
        subtitle="Login to continue managing your workspace."
      >
        <form className="auth-form" onSubmit={handleSubmit}>
          <ErrorMessage message={apiError} />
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
          <div className="auth-link-row">
            <Link to="/forgot-password">Forgot password?</Link>
          </div>
          <div>
            <p>alamshams8126@gmail.com</p>
            <p>@Password123</p>
          </div>
          <Button type="submit" loading={loading}>
            Login
          </Button>
          <p className="auth-footer">
            New here? <Link to="/register">Create account</Link>
          </p>
        </form>
      </AuthCard>
    </FormContainer>
  );
};

export default Login;
