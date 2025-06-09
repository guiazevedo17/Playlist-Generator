import { useEffect, useState } from "react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import {
  handleLogin,
  useHandleLoginWithGoogle,
} from "../../business/authBusiness";
import { useSession } from "../../hooks/useSession";
import { useNavigation } from "../../hooks/useNavigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../../schemas/authSchema";
import ErrorToast from "../../components/ErrorToast";

function Login() {
  const loginWithGoogle = useHandleLoginWithGoogle();
  const { navigateToHome } = useNavigation();
  const { startAuthenticatedSession } = useSession();

  const [errorToast, setErrorToast] = useState({ message: "", visible: false });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    shouldFocusError: false,
    resolver: zodResolver(loginSchema),
  });

  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      console.log("Erros de validação:", errors);
    }
  }, [errors]);

  const onSubmit = async ({ email, password }) => {
    try {
      console.log("Tentando fazer login com:\n* " + email + "\n* " + password);
      const response = await handleLogin(
        email,
        password,
        navigateToHome,
        startAuthenticatedSession
      );
      console.log(response);
    } catch (err) {
      setErrorToast({
        message: err.message || "Erro ao fazer login",
        visible: true,
      });
    }
  };

  return (
    <>
      <h1>Legal que veio curtir com a gente novamente</h1>

      <div>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Input
            type="email"
            placeholder="Email"
            error={errors.email?.message}
            {...register("email")}
          />
          <Input
            type="password"
            placeholder="Senha"
            error={errors.password?.message}
            {...register("password")}
          />

          <Button type="submit">Entrar</Button>
        </form>

        <p>
          Ainda não possui uma conta? <a href="/create-account">Cadastre-se</a>
        </p>

        <div className="other-line">
          <div className="line"></div>
          <p>ou</p>
          <div className="line"></div>
        </div>

        <Button isPrimary={false} onClick={() => loginWithGoogle()}>
          Continuar com <img src="src/assets/google.svg" alt="Google" />
        </Button>
      </div>

      <ErrorToast
        message={errorToast.message}
        isVisible={errorToast.visible}
        onClose={() => setErrorToast({ ...errorToast, visible: false })}
      />
    </>
  );
}

export default Login;
