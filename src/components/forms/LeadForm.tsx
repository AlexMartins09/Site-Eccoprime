"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const SERIES_OPTIONS = [
  "Maternal / Jardim (Educação Infantil)",
  "1º ao 5º ano (Fundamental I)",
  "6º ao 9º ano (Fundamental II)",
  "1ª à 3ª série (Ensino Médio)",
  "Ainda não sei / quero orientação",
];

const leadSchema = z.object({
  name: z.string().trim().min(2, "Informe o nome completo"),
  phone: z
    .string()
    .trim()
    .min(10, "Informe um telefone/WhatsApp válido")
    .max(20, "Telefone inválido"),
  email: z.string().trim().email("Informe um e-mail válido"),
  studentAge: z
    .string()
    .trim()
    .min(1, "Informe a idade do aluno"),
  grade: z.string().min(1, "Selecione a série de interesse"),
  message: z.string().trim().optional(),
});

type LeadFormValues = z.infer<typeof leadSchema>;

export default function LeadForm({
  id,
  title = "Solicite mais informações",
  description = "Preencha o formulário e um de nossos consultores entrará em contato para agendar sua visita.",
  compact = false,
  className,
}: {
  id?: string;
  title?: string;
  description?: string;
  compact?: boolean;
  className?: string;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormValues>({ resolver: zodResolver(leadSchema) });

  const onSubmit = async (data: LeadFormValues) => {
    setStatus("submitting");
    // Ponto de integração: substituir por chamada real (ex.: /api/lead, CRM ou RD Station).
    await new Promise((resolve) => setTimeout(resolve, 900));
    console.info("Novo lead Eccoprime:", data);
    setStatus("success");
    reset();
  };

  const inputClasses =
    "w-full rounded-xl border border-primary-950/12 bg-white px-4 py-3 text-sm text-primary-950 placeholder:text-primary-950/40 transition-colors focus:border-primary-600 focus:outline-none";

  return (
    <div
      id={id}
      className={cn(
        "scroll-mt-28 rounded-3xl border border-primary-950/8 bg-cream-50 p-6 shadow-[0_30px_80px_-30px_rgba(20,35,26,0.25)] sm:p-8",
        className
      )}
    >
      {!compact && (
        <div className="mb-6">
          <h3 className="font-serif text-2xl font-medium text-primary-950">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-primary-900/65">{description}</p>
        </div>
      )}

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-3 rounded-2xl bg-primary-50 px-6 py-10 text-center"
          >
            <CheckCircle2 className="h-10 w-10 text-primary-600" aria-hidden />
            <p className="font-serif text-xl font-medium text-primary-950">
              Recebemos sua solicitação!
            </p>
            <p className="text-sm text-primary-900/70">
              Em breve, um de nossos consultores entrará em contato para agendar sua visita.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-2 text-sm font-medium text-primary-700 underline underline-offset-4"
            >
              Enviar outra solicitação
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            noValidate
          >
            <div className="sm:col-span-2">
              <label htmlFor={`${id}-name`} className="mb-1.5 block text-xs font-medium text-primary-900/70">
                Nome completo
              </label>
              <input id={`${id}-name`} className={inputClasses} placeholder="Seu nome" {...register("name")} />
              {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
            </div>

            <div>
              <label htmlFor={`${id}-phone`} className="mb-1.5 block text-xs font-medium text-primary-900/70">
                Telefone / WhatsApp
              </label>
              <input
                id={`${id}-phone`}
                className={inputClasses}
                placeholder="(81) 90000-0000"
                inputMode="tel"
                {...register("phone")}
              />
              {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
            </div>

            <div>
              <label htmlFor={`${id}-email`} className="mb-1.5 block text-xs font-medium text-primary-900/70">
                E-mail
              </label>
              <input
                id={`${id}-email`}
                type="email"
                className={inputClasses}
                placeholder="voce@email.com"
                {...register("email")}
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor={`${id}-age`} className="mb-1.5 block text-xs font-medium text-primary-900/70">
                Idade do aluno
              </label>
              <input
                id={`${id}-age`}
                className={inputClasses}
                placeholder="Ex.: 6 anos"
                {...register("studentAge")}
              />
              {errors.studentAge && (
                <p className="mt-1 text-xs text-red-600">{errors.studentAge.message}</p>
              )}
            </div>

            <div>
              <label htmlFor={`${id}-grade`} className="mb-1.5 block text-xs font-medium text-primary-900/70">
                Série de interesse
              </label>
              <select id={`${id}-grade`} className={inputClasses} defaultValue="" {...register("grade")}>
                <option value="" disabled>
                  Selecione
                </option>
                {SERIES_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.grade && <p className="mt-1 text-xs text-red-600">{errors.grade.message}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor={`${id}-message`} className="mb-1.5 block text-xs font-medium text-primary-900/70">
                Mensagem (opcional)
              </label>
              <textarea
                id={`${id}-message`}
                rows={3}
                className={inputClasses}
                placeholder="Conte um pouco sobre o que você procura"
                {...register("message")}
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary-800 px-6 py-4 text-sm font-medium text-cream-50 transition-all hover:bg-primary-900 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-70"
              >
                {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
                Quero falar com um consultor
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed text-primary-900/50">
                Ao enviar, você concorda em receber comunicações da Eccoprime. Seus dados estão
                protegidos e não serão compartilhados com terceiros.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
