import { z } from "zod";

// Mêmes règles que registerSchema dans src/routes/auth.ts du backend.
export const RegisterSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, "Au moins 3 caractères")
    .max(20, "Au plus 20 caractères")
    .regex(/^[a-z0-9_]+$/i, "Lettres, chiffres et _ uniquement"),
  displayName: z
    .string()
    .trim()
    .min(1, "Le nom affiché est obligatoire")
    .max(40, "Au plus 40 caractères"),
  password: z.string().min(6, "Au moins 6 caractères"),
});

export type RegisterInput = z.infer<typeof RegisterSchema>;
