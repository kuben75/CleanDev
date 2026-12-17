import { z } from "zod";

export const formSchema = z.object({
    name: z.string().trim().min(2, "Podaj prawidłowe imię.").max(120, "Imię jest zbyt długie."),
    email: z.email("Podaj prawidłowy adres e-mail."),
    subject: z.string().min(2, "Brak tematu.").max(200),
    message: z.string().max(5000, "Wiadomość jest zbyt długa.").optional(),
    phone: z.string().trim().max(30, "Numer telefonu jest zbyt długi.").optional(),
    projectType: z.string().min(2, "Wybierz rodzaj projektu.").max(80),
});
