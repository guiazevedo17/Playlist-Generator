import "./ConfirmationModal.css";
import Button from "../Button";

const ConfirmationModal = ({ message, onCancel, onConfirm }) => {
  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <p>{message}</p>
        <div className="modal-actions">
          <Button isPrimary={false} className="cancel-btn" onClick={onCancel}>
            Cancelar
          </Button>
          <Button isPrimary={true} className="confirm-btn" onClick={onConfirm}>
            Confirmar
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
