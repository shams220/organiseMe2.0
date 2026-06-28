import Button from "../Button/Button";
import Modal from "../Modal/Modal";
import "./ConfirmationModal.css";

const ConfirmationModal = ({ open, title, message, onClose, onConfirm }) => {
  return (
    <Modal open={open} title={title} onClose={onClose}>
      <p className="confirm-text">{message}</p>
      <div className="confirm-actions">
        <button type="button" onClick={onClose}>
          Cancel
        </button>
        <Button type="button" onClick={onConfirm}>
          Confirm
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmationModal;
