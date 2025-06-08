import { login, register, loginWithGoogle } from "../services/authService";
import { useGoogleLogin } from "@react-oauth/google";
import { useNavigation } from "../hooks/useNavigation";
import { useSession } from "../hooks/useSession";

export const handleLogin = async (
  email,
  password,
  navigateToHome,
  startAuthenticatedSession
) => {
  const credentials = { email, password };
  const response = await login(credentials);
  console.log(response);
  startAuthenticatedSession(response);
  navigateToHome();
  return response.data;
};

export const handleRegister = async (email, password, navigateToLogin) => {
  const userData = { email, password };
  console.log(userData);
  const response = await register(userData);
  console.log(response);
  navigateToLogin();
  return response;
};

export const useHandleLoginWithGoogle = () => {
  const { navigateToHome } = useNavigation();
  const { startAuthenticatedSession } = useSession();

  return useGoogleLogin({
    flow: "auth-code",
    redirect_uri: "http://localhost:5173",
    onSuccess: async ({ code }) => {
      try {
        const response = await loginWithGoogle(code);
        startAuthenticatedSession(response);
        navigateToHome();
      } catch (error) {
        console.error("Erro durante login com Google:", error);
      }
    },
    onError: (error) => {
      console.error("Erro no login com Google:", error);
    },
  });
};
