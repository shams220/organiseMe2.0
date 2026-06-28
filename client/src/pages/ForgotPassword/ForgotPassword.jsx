import { useState } from "react";
import { Link } from "react-router-dom";
import AuthCard from "../../components/AuthCard/AuthCard";
import Button from "../../components/Button/Button";
import FormContainer from "../../components/FormContainer/FormContainer";
import Input from "../../components/Input/Input";
import Modal from "../../components/Modal/Modal";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [open, setOpen] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setOpen(true);
  };

  return (
    <FormContainer>
      <AuthCard
        title="Reset password"
        subtitle="Password reset is UI only for this phase."
      >
        <form className="auth-form" onSubmit={handleSubmit}>
          <Input
            label="Email"
            name="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <Button type="submit">Continue</Button>
          <p className="auth-footer">
            Remember password? <Link to="/login">Back to login</Link>
          </p>
        </form>
      </AuthCard>
      <Modal
        open={open}
        title="Reset link"
        onClose={() => setOpen(false)}
      >
        <p className="forgot-note">
          Password reset backend will be added in a later phase.
        </p>
      </Modal>
    </FormContainer>
  );
};

export default ForgotPassword;
