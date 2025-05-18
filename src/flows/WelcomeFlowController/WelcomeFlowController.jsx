import { useState, useEffect } from "react";
import WelcomeCard from "../../components/WelcomeCard";
import { useNavigation } from "../../hooks/useNavigation";
import Home from "../../pages/Home";
import { useSession } from "../../hooks/useSession";
import "./WelcomeFlowController.css";

const WelcomeFlowController = () => {
  const { sessionType, loading, startGuestSession } = useSession();
  const [showWelcome, setShowWelcome] = useState(false);
  const { navigateToLogin, navigateToCreateAccount } = useNavigation();

  useEffect(() => {
    if (!loading && !sessionType) {
      setShowWelcome(true);
    }
  }, [sessionType, loading]);

  const handleSkip = () => {
    startGuestSession();
    setShowWelcome(false);
  };

  return (
    <div className="welcome-flow-wrapper">
      {showWelcome && (
        <div className="welcome-overlay">
          <WelcomeCard
            onLogin={navigateToLogin}
            onRegister={navigateToCreateAccount}
            onSkip={handleSkip}
          />
        </div>
      )}
      <Home />
    </div>
  );
};

export default WelcomeFlowController;
