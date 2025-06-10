import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().min(1, "Por favor, insira um email").email("Email inválido"),
  password: z.string().min(1, "Por favor, insira uma senha"),
});

export const registerSchema = z.object({
  name: z.string().min(1, "Por favor, insira um nome"),
  birthDate: z
  .string()
  .min(1, "Por favor, insira uma data")
  .regex(
    /^\d{2}\/\d{2}\/\d{4}$/,
    "Use o formato dd/mm/aaaa"
  )
  .refine((value) => {
    const [day, month, year] = value.split("/").map(Number);
    const date = new Date(year, month - 1, day);
    return (
      date.getDate() === day &&
      date.getMonth() === month - 1 &&
      date.getFullYear() === year
    );
  }, {
    message: "Data inválida",
  }),
  email: z.string().min(1, "Por favor, insira um email").email("Email inválido"),
  password: z
  .string()
  .min(8, "A senha deve ter no mínimo 8 caracteres")
  .refine((val) => /[a-z]/.test(val), "A senha deve conter ao menos uma letra minúscula")
  .refine((val) => /[A-Z]/.test(val), "A senha deve conter ao menos uma letra maiúscula")
  .refine((val) => /[0-9]/.test(val), "A senha deve conter ao menos um número")
  .refine((val) => /[^A-Za-z0-9]/.test(val), "A senha deve conter ao menos um caractere especial")
});
