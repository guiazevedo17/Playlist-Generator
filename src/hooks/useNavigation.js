import { useNavigate } from "react-router-dom";
import { paths } from "../navigation/paths";

export const useNavigation = () => {
  const navigate = useNavigate();

  const navigateToHome = () => navigate(paths.home);
  const navigateToLogin = () => navigate(paths.login);
  const navigateToCreateAccount = () => navigate(paths.createAccount);

  return {
    navigateToHome,
    navigateToLogin,
    navigateToCreateAccount,
  };
};
