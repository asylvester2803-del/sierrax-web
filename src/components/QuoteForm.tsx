"use client";

import { FormEvent, ReactNode, useMemo, useState } from "react";
import { sectors } from "@/data/sectors";
import { products } from "@/data/products";
import {
  COMPANY,
  FORM_ENDPOINT,
  buildMailtoLink,
  buildWhatsAppLink,
} from "@/lib/constants";

type FormState = {
  nombre: string;
  empresa: string;
  correo: string;
  telefono: string;
  ciudad: string;
  sector: string;
  producto: string;
  cantidad: string;
  mensaje: string;
};

type SubmitStatus = "idle" | "submitting" | "success" | "error" | "no-backend";

const emptyForm: FormState = {
  nombre: "",
  empresa: "",
  correo: "",
  telefono: "",
  ciudad: "",
  sector: "",
  producto: "",
  cantidad: "",
  mensaje: "",
};

export default function QuoteForm({
  initialSector = "",
  initialProduct = "",
}: {
  initialSector?: string;
  initialProduct?: string;
}) {
  const [form, setForm] = useState<FormState>({
    ...emptyForm,
    sector: initialSector,
    producto: initialProduct,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.nombre.trim()) next.nombre = "Ingresa tu nombre completo.";
    if (!form.correo.trim()) {
      next.correo = "Ingresa tu correo.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) {
      next.correo = "Ingresa un correo válido.";
    }
    if (!form.telefono.trim()) next.telefono = "Ingresa un teléfono de contacto.";
    if (!form.sector) next.sector = "Selecciona un sector.";
    if (!form.mensaje.trim()) next.mensaje = "Cuéntanos brevemente qué necesitas.";

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  const summaryText = useMemo(() => {
    const lines = [
      `Nombre: ${form.nombre || "-"}`,
      `Empresa: ${form.empresa || "-"}`,
      `Correo: ${form.correo || "-"}`,
      `Teléfono: ${form.telefono || "-"}`,
      `Ciudad: ${form.ciudad || "-"}`,
      `Sector: ${form.sector || "-"}`,
      `Producto de interés: ${form.producto || "-"}`,
      `Cantidad aproximada: ${form.cantidad || "-"}`,
      `Mensaje: ${form.mensaje || "-"}`,
    ];
    return lines.join("\n");
  }, [form]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    // Mientras no exista una integración real (Formspree, Resend o una API propia),
    // el formulario NO afirma haber enviado la solicitud: informa al usuario que use
    // los botones de correo o WhatsApp, que sí son 100% funcionales hoy.
    if (!FORM_ENDPOINT) {
      setStatus("no-backend");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm(emptyForm);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputBase =
    "w-full rounded-md border bg-paper px-4 py-3 font-body text-sm text-ink placeholder:text-ink-faint transition-colors focus:border-accent focus:outline-none";

  return (
    <div className="flex flex-col gap-8">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="Nombre completo" required error={errors.nombre}>
            <input
              type="text"
              className={`${inputBase} ${errors.nombre ? "border-accent" : "border-line"}`}
              value={form.nombre}
              onChange={(e) => update("nombre", e.target.value)}
              aria-invalid={!!errors.nombre}
              autoComplete="name"
            />
          </Field>

          <Field label="Empresa" error={errors.empresa}>
            <input
              type="text"
              className={`${inputBase} border-line`}
              value={form.empresa}
              onChange={(e) => update("empresa", e.target.value)}
              autoComplete="organization"
            />
          </Field>

          <Field label="Correo" required error={errors.correo}>
            <input
              type="email"
              className={`${inputBase} ${errors.correo ? "border-accent" : "border-line"}`}
              value={form.correo}
              onChange={(e) => update("correo", e.target.value)}
              aria-invalid={!!errors.correo}
              autoComplete="email"
            />
          </Field>

          <Field label="Teléfono" required error={errors.telefono}>
            <input
              type="tel"
              className={`${inputBase} ${errors.telefono ? "border-accent" : "border-line"}`}
              value={form.telefono}
              onChange={(e) => update("telefono", e.target.value)}
              aria-invalid={!!errors.telefono}
              autoComplete="tel"
            />
          </Field>

          <Field label="Ciudad" error={errors.ciudad}>
            <input
              type="text"
              className={`${inputBase} border-line`}
              value={form.ciudad}
              onChange={(e) => update("ciudad", e.target.value)}
              autoComplete="address-level2"
            />
          </Field>

          <Field label="Sector" required error={errors.sector}>
            <select
              className={`${inputBase} ${errors.sector ? "border-accent" : "border-line"}`}
              value={form.sector}
              onChange={(e) => update("sector", e.target.value)}
              aria-invalid={!!errors.sector}
            >
              <option value="">Selecciona un sector</option>
              {sectors.map((s) => (
                <option key={s.slug} value={s.name}>
                  {s.name}
                </option>
              ))}
              <option value="Otro">Otro</option>
            </select>
          </Field>

          <Field label="Producto de interés" error={errors.producto}>
            <select
              className={`${inputBase} border-line`}
              value={form.producto}
              onChange={(e) => update("producto", e.target.value)}
            >
              <option value="">Selecciona un producto</option>
              {products.map((p) => (
                <option key={p.slug} value={p.name}>
                  {p.name}
                </option>
              ))}
              <option value="Aún no lo sé">Aún no lo sé</option>
            </select>
          </Field>

          <Field label="Cantidad aproximada" error={errors.cantidad}>
            <input
              type="text"
              placeholder="Ej. 10 unidades, 2 cajas, etc."
              className={`${inputBase} border-line`}
              value={form.cantidad}
              onChange={(e) => update("cantidad", e.target.value)}
            />
          </Field>
        </div>

        <Field label="Mensaje" required error={errors.mensaje}>
          <textarea
            rows={5}
            className={`${inputBase} resize-none ${errors.mensaje ? "border-accent" : "border-line"}`}
            value={form.mensaje}
            onChange={(e) => update("mensaje", e.target.value)}
            aria-invalid={!!errors.mensaje}
          />
        </Field>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3.5 font-body text-sm font-semibold uppercase tracking-wide text-white shadow-subtle transition-all duration-200 hover:bg-accent-light hover:shadow-card-hover disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Enviando…" : "Enviar solicitud"}
        </button>

        <div role="status" aria-live="polite">
          {status === "success" && (
            <p className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 font-body text-sm text-emerald-800">
              Tu solicitud fue enviada correctamente. Te contactaremos pronto.
            </p>
          )}
          {status === "error" && (
            <p className="rounded-md border border-accent/25 bg-accent/5 px-4 py-3 font-body text-sm text-accent-dark">
              Ocurrió un problema al enviar tu solicitud. Intenta nuevamente o
              escríbenos por correo o WhatsApp con los botones de abajo.
            </p>
          )}
          {status === "no-backend" && (
            <p className="rounded-md border border-line bg-mist px-4 py-3 font-body text-sm text-ink-soft">
              Este formulario todavía no está conectado a un sistema de envío
              automático. Usa los botones de correo o WhatsApp que están
              debajo para enviarnos tu solicitud directamente con los datos
              que completaste.
            </p>
          )}
        </div>
      </form>

      {/* Vías de contacto siempre funcionales, con o sin backend */}
      <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row">
        <a
          href={buildMailtoLink(
            "Solicitud de cotización",
            `Hola SIERRAX,\n\n${summaryText}`
          )}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-ink/15 px-5 py-3 font-body text-sm font-semibold text-ink transition-colors hover:border-ink"
        >
          Enviar por correo ({COMPANY.email})
        </a>
        <a
          href={buildWhatsAppLink(`Hola SIERRAX,\n\n${summaryText}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 font-body text-sm font-semibold text-white transition-colors hover:bg-ink/85"
        >
          Enviar por WhatsApp
        </a>
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-body text-sm font-medium text-ink">
        {label}
        {required && <span className="ml-1 text-accent">*</span>}
      </span>
      {children}
      {error && (
        <span className="font-body text-xs text-accent">{error}</span>
      )}
    </label>
  );
}
