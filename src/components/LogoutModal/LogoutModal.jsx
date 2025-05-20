import Button from "../Button";
import "./LogoutModal.css";

const LogoutModal = ({ onCancel, onConfirm }) => {
  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <p>Tem certeza que deseja sair?</p>
        <div className="modal-actions">
          <Button isPrimary={false} className="cancel-btn" onClick={onCancel}>Cancelar</Button>
          <Button isPrimary={true} className="cancel-btn" onClick={onConfirm}>Confirmar</Button>
        </div>
      </div>
    </div>
  );
};

export default LogoutModal;
