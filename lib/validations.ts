import { z } from "zod";

export const loginSchema = z.object({
  firstName: z.string().trim().min(2, "Prénom requis"),
  lastName: z.string().trim().min(2, "Nom requis"),
  email: z.string().trim().email("Adresse e-mail invalide")
});

export type LoginInput = z.infer<typeof loginSchema>;
