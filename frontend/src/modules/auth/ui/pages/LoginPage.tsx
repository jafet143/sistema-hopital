import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useLogin } from "../../hooks/useLogin";
import { getHomeRoute } from "../utils/getHomeRoute";

import { useToast } from "@/shared/hooks/useToast";
import Toast from "@/shared/components/Toast";
import { TOAST_TYPES } from "@/shared/types/ToastType";
import { useAbortableTask } from "@/shared/hooks/useAbortableTask";

export default function LoginPage() {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useLogin();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { run } = useAbortableTask();
  const { toast, showToast, hideToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const user = await run((signal) =>
        mutateAsync({
          username,
          password,
          signal,
        })
      );

      navigate(getHomeRoute(user.roles));
    } catch (error: any) {

      if (error?.name === "RequestAbortedError" || error?.name === "AbortError") {
        return;
      }

      showToast("Credenciales incorrectas", TOAST_TYPES.ERROR);
    }
  };

  return (
    <div className="grid w-full max-w-5xl overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-emerald-950/10 md:grid-cols-[1.05fr_0.95fr]">
      <section className="hidden bg-emerald-950 p-10 text-white md:flex md:flex-col md:justify-between">
        <div>
          <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400 text-2xl font-black text-emerald-950">
            CN
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-200">
            Clinica Nova
          </p>

          <h1 className="max-w-md text-4xl font-bold leading-tight">
            Gestion clinica clara para equipos en movimiento.
          </h1>

          <p className="mt-5 max-w-sm text-sm leading-6 text-emerald-100/80">
            Consulta pacientes, citas y tratamientos desde un panel mas limpio,
            rapido y preparado para el trabajo diario.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-2xl bg-white/10 p-4">
            <p className="text-2xl font-bold">24/7</p>
            <p className="mt-1 text-xs text-emerald-100/70">Acceso</p>
          </div>
          <div className="rounded-2xl bg-white/10 p-4">
            <p className="text-2xl font-bold">3</p>
            <p className="mt-1 text-xs text-emerald-100/70">Modulos</p>
          </div>
          <div className="rounded-2xl bg-white/10 p-4">
            <p className="text-2xl font-bold">OK</p>
            <p className="mt-1 text-xs text-emerald-100/70">Seguro</p>
          </div>
        </div>
      </section>

      <form
        onSubmit={handleSubmit}
        className="flex min-h-[560px] flex-col justify-center p-8 sm:p-10"
      >
        <div className="mb-8">
          <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            Acceso privado
          </span>

          <h2 className="mt-5 text-3xl font-bold text-slate-900">
            Bienvenido
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Ingresa con tus credenciales para continuar.
          </p>
        </div>

        <input
          className="mb-3 h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          placeholder="Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="mb-5 h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="h-12 w-full rounded-2xl bg-emerald-600 font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isPending}
        >
          {isPending ? "Ingresando..." : "Ingresar"}
        </button>

        <p className="mt-6 text-center text-xs text-slate-400">
          Plataforma de gestion asistencial
        </p>
      </form>

      <Toast
        show={toast.show}
        type={toast.type}
        message={toast.message}
        onClose={hideToast}
      />

    </div>
  );
}
