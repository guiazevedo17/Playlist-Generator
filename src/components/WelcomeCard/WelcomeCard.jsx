import "./WelcomeCard.css";
import Button from "../Button";

const WelcomeCard = ({ onLogin, onRegister, onSkip }) => {
  return (
    <div className="welcome-card">
      <h2 className="welcome-title">Bora ouvir um som?</h2>
      <p className="welcome-description">
        Entre ou cadastre-se para poder manter o histórico das suas playlists e acessá-las a qualquer momento.
      </p>

      <div className="welcome-buttons">
        <Button isPrimary={true} onClick={onLogin}>
          Entrar
        </Button>
        <Button isPrimary={false} onClick={onRegister}>
          Cadastrar
        </Button>
      </div>

      <p className="welcome-skip" onClick={onSkip}>
        Permanecer desconectado
      </p>
    </div>
  );
};

export default WelcomeCard;
