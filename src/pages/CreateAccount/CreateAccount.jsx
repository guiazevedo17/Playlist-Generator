import { useEffect, useState } from "react";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../schemas/authSchema";
import {
  handleRegister,
  useHandleLoginWithGoogle,
} from "../../business/authBusiness";
import { useNavigation } from "../../hooks/useNavigation";
import ErrorToast from "../../components/ErrorToast";

function CreateAccount() {
  const loginWithGoogle = useHandleLoginWithGoogle();
  const { navigateToLogin } = useNavigation();

  const [errorToast, setErrorToast] = useState({ message: "", visible: false });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    shouldFocusError: false,
    resolver: zodResolver(registerSchema),
  });

  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      console.log("Erros de validação:", errors);
    }
  }, [errors]);

  const onSubmit = async (data) => {
    try {
      console.log("Tentando criar conta com:", data);
      await handleRegister(data, navigateToLogin);
    } catch (err) {
      setErrorToast({
        message: err.message || "Erro ao criar conta",
        visible: true,
      });
    }
  };

  return (
    <>
      <h1>Criar Conta</h1>

      <div>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <Input
            type="text"
            placeholder="Nome"
            error={errors.name?.message}
            {...register("name")}
          />
          <Input
            type="date"
            placeholder="Data de Nascimento"
            error={errors.birthDate?.message}
            {...register("birthDate")}
          />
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

          <Button type="submit">Cadastrar</Button>
        </form>

        <p>
          Já possui uma conta? <a href="/login">Entrar</a>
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

export default CreateAccount;
