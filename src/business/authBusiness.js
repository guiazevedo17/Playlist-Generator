import { login, register, loginWithGoogle } from "../services/authService";
import { useGoogleLogin } from '@react-oauth/google';
import { useNavigation } from "../hooks/useNavigation";
import { useSession } from "../hooks/useSession";

export const handleLogin = (email, password) => {
  const credentials = { email, password };
  console.log(credentials);
  return login(credentials);
};

export const handleRegister = (email, password) => {
  const userData = { email, password };
  console.log(userData);
  return register(userData);
};

export const useHandleLoginWithGoogle = () => {
  const { navigateToHome } = useNavigation();
  const { startAuthenticatedSession } = useSession();

  return useGoogleLogin({
    flow: 'auth-code',
    redirect_uri: 'http://localhost:5173', // necessário estar cadastrado no Google Cloud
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
    }
  });
};