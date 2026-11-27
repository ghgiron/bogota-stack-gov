"use client";

import {
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  Database,
  FileBadge,
  Fingerprint,
  IdCard,
  Loader2,
  MapPin,
  MessageSquare,
  RefreshCw,
  ScanFace,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import type React from "react";
import { useState } from "react";

const KYC_SUBSTEPS = [
  {
    code: "1a",
    title: "Captura nativa",
    doneLabel: "Capturado",
    desc: "Documento (anverso y reverso) y fotografía en vivo en el navegador.",
    icon: Camera,
  },
  {
    code: "1b",
    title: "Extracción OCR",
    doneLabel: "Extraído",
    desc: "Lectura estructurada de número de documento, nombres y fecha de nacimiento.",
    icon: IdCard,
  },
  {
    code: "1c",
    title: "Detección facial",
    doneLabel: "Válido",
    desc: "Validación de iluminación, ángulo frontal y ausencia de oclusiones.",
    icon: ScanFace,
  },
  {
    code: "1d",
    title: "Prueba de vida",
    doneLabel: "99.8%",
    desc: "Control anti-suplantación ante fotografías impresas o pantallas.",
    icon: ShieldCheck,
  },
  {
    code: "1e",
    title: "Cotejo facial 1:1",
    doneLabel: "98.4%",
    desc: "Comparación vectorial entre la captura en vivo y el documento.",
    icon: Fingerprint,
  },
  {
    code: "1f",
    title: "Cotejo registral ANI",
    doneLabel: "Vigente",
    desc: "Verificación de vigencia del documento contra la Registraduría Nacional.",
    icon: Database,
  },
];

export const Kyc4StepsWizard: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [substepExecution, setSubstepExecution] = useState<{
    isRunning: boolean;
    completed: number;
  }>({ isRunning: false, completed: 0 });

  const [otpCode, setOtpCode] = useState<string>("894120");
  const [otpVerified, setOtpVerified] = useState<boolean>(true);
  const [localidad, setLocalidad] = useState<string>("Kennedy");
  const [direccion, setDireccion] = useState<string>("Calle 38 Sur # 78K - 14");
  const [consentAceptado, setConsentAceptado] = useState<boolean>(true);

  const runSubstepsSim = () => {
    setSubstepExecution({ isRunning: true, completed: 0 });
    let progress = 0;
    const interval = setInterval(() => {
      progress += 1;
      setSubstepExecution({ isRunning: true, completed: progress });
      if (progress >= 6) {
        clearInterval(interval);
        setSubstepExecution({ isRunning: false, completed: 6 });
      }
    }, 350);
  };

  const steps = [
    { num: 1, label: "Prueba Documental" },
    { num: 2, label: "Desafío OTP" },
    { num: 3, label: "Domicilio" },
    { num: 4, label: "Consentimiento" },
  ];

  return (
    <div className="w-full overflow-hidden rounded-[8px] border border-[#E5E7EB] bg-white font-body dark:border-gray-800 dark:bg-[#111827]">
      {/* Cabecera compacta */}
      <div className="flex flex-col justify-between gap-3 border-b border-[#E5E7EB] bg-[#F8F9FA] p-4 sm:flex-row sm:items-center sm:px-5 dark:border-gray-800 dark:bg-[#111827]">
        <div>
          <p className="font-mono text-[11px] font-semibold text-gray-500 uppercase dark:text-gray-400">
            Flujo de Enrolamiento · Guía 1.5
          </p>
          <h3 className="mt-0.5 font-heading text-base font-bold text-[#1E1E1E] dark:text-gray-50">
            Simulador interactivo de verificación en 4 pasos
          </h3>
        </div>

        <button
          type="button"
          onClick={() => {
            setCurrentStep(1);
            setSubstepExecution({ isRunning: false, completed: 0 });
          }}
          className="inline-flex min-h-[38px] items-center gap-1.5 self-start rounded-[5px] border border-[#E5E7EB] bg-white px-3 py-1.5 font-heading text-xs font-semibold text-[#1E1E1E] transition-colors hover:bg-[#F8F9FA] sm:self-auto dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
        >
          <RefreshCw className="h-3.5 w-3.5 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />
          <span>Reiniciar</span>
        </button>
      </div>

      {/* Selector de pasos */}
      <div className="border-b border-[#E5E7EB] bg-white px-4 py-3 sm:px-5 dark:border-gray-800 dark:bg-[#111827]">
        <nav aria-label="Progreso de verificación de identidad">
          <ol className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {steps.map((s) => {
              const isCurrent = currentStep === s.num;
              const isDone = currentStep > s.num;
              return (
                <li key={s.num}>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(s.num)}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`flex w-full items-center gap-2.5 rounded-[6px] border p-2.5 text-left transition-colors ${
                      isCurrent
                        ? "border-[#CC0E35] bg-white text-[#1E1E1E] dark:border-[#F43F5E] dark:bg-[#111827] dark:text-gray-50"
                        : "border-[#E5E7EB] bg-[#F8F9FA] text-gray-600 hover:text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-400 dark:hover:text-gray-50"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                        isCurrent
                          ? "bg-[#CC0E35] text-white dark:bg-[#E11D48]"
                          : isDone
                            ? "bg-[#1E1E1E] text-white"
                            : "bg-[#E5E7EB] text-[#1E1E1E] dark:text-gray-50"
                      }`}
                    >
                      {isDone ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : s.num}
                    </span>
                    <span className="truncate font-heading text-xs font-semibold">{s.label}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>

      {/* Contenido del paso activo */}
      <div className="p-4 sm:p-5">
        {currentStep === 1 && (
          <div className="space-y-4">
            <div className="flex flex-col justify-between gap-3 rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-3.5 sm:flex-row sm:items-center dark:border-gray-800 dark:bg-[#111827]">
              <div>
                <h4 className="font-heading text-sm font-bold text-[#1E1E1E] dark:text-gray-50">
                  Paso 1: Validación documental y biométrica (6 controles)
                </h4>
                <p className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">
                  Verificación efímera contra fuentes autoritativas sin almacenamiento de imágenes.
                </p>
              </div>
              <button
                type="button"
                disabled={substepExecution.isRunning}
                onClick={runSubstepsSim}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-[5px] bg-[#CC0E35] px-4 py-2 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#A60B2B] disabled:opacity-50 dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
              >
                {substepExecution.isRunning ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    <span>Verificando...</span>
                  </>
                ) : (
                  <>
                    <ScanFace className="h-4 w-4" aria-hidden="true" />
                    <span>Simular controles</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {KYC_SUBSTEPS.map((sub, idx) => {
                const Icon = sub.icon;
                const isDone = substepExecution.completed >= idx + 1;
                return (
                  <div
                    key={sub.code}
                    className={`rounded-[6px] border p-3.5 transition-colors ${
                      isDone ? "border-[#1E1E1E] bg-[#F8F9FA] dark:bg-[#111827]" : "border-[#E5E7EB] bg-white dark:border-gray-800 dark:bg-[#111827]"
                    }`}
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-gray-500 dark:text-gray-400">
                        {sub.code}
                      </span>
                      {isDone ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#1E1E1E] dark:text-gray-50">
                          <Check className="h-3 w-3 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />
                          {sub.doneLabel}
                        </span>
                      ) : (
                        <Icon className="h-3.5 w-3.5 text-gray-400" aria-hidden="true" />
                      )}
                    </div>
                    <h5 className="font-heading text-xs font-bold text-[#1E1E1E] dark:text-gray-50">{sub.title}</h5>
                    <p className="mt-1 text-[11px] leading-relaxed text-gray-600 dark:text-gray-400">{sub.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[5px] bg-[#CC0E35] px-4 py-2 font-heading text-xs font-semibold text-white transition-colors hover:bg-[#A60B2B] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
              >
                <span>Siguiente: Desafío OTP</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="mx-auto max-w-xl space-y-4">
            <div className="flex items-start gap-3">
              <MessageSquare className="mt-0.5 h-5 w-5 shrink-0 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />
              <div>
                <h4 className="font-heading text-sm font-bold text-[#1E1E1E] dark:text-gray-50">
                  Paso 2: Verificación de canales de contacto (OTP)
                </h4>
                <p className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">
                  Validación de posesión efectiva de teléfono celular y correo electrónico con
                  código de un solo uso.
                </p>
              </div>
            </div>

            <div className="space-y-3 rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-4 dark:border-gray-800 dark:bg-[#111827]">
              <div className="flex items-center justify-between rounded-[6px] border border-[#E5E7EB] bg-white p-3 text-xs dark:border-gray-800 dark:bg-[#111827]">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4 text-[#1E1E1E] dark:text-gray-50" aria-hidden="true" />
                  <span className="font-medium text-[#1E1E1E] dark:text-gray-50">+57 312 ••• ••89</span>
                </div>
                <span className="font-mono text-[11px] font-semibold text-gray-600 dark:text-gray-400">
                  SMS enviado
                </span>
              </div>

              <div>
                <label
                  htmlFor="otp-code-input"
                  className="mb-1.5 block font-heading text-xs font-semibold text-[#1E1E1E] dark:text-gray-50"
                >
                  Código OTP de 6 dígitos
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="otp-code-input"
                    type="text"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    className="min-h-[40px] w-36 rounded-[5px] border border-[#E5E7EB] bg-white px-3 text-center font-mono text-base font-bold tracking-widest text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
                  />
                  <button
                    type="button"
                    onClick={() => setOtpVerified(true)}
                    className="min-h-[40px] rounded-[5px] bg-[#CC0E35] px-4 font-heading text-xs font-semibold text-white hover:bg-[#A60B2B] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
                  >
                    Verificar
                  </button>
                </div>
                {otpVerified && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#1E1E1E] dark:text-gray-50">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />
                    Canal validado con vigencia de un solo uso.
                  </p>
                )}
              </div>
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="min-h-[40px] rounded-[5px] border border-[#E5E7EB] bg-white px-4 font-heading text-xs font-semibold text-[#1E1E1E] hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
              >
                Volver
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[5px] bg-[#CC0E35] px-4 font-heading text-xs font-semibold text-white hover:bg-[#A60B2B] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
              >
                <span>Siguiente: Domicilio</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="mx-auto max-w-xl space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />
              <div>
                <h4 className="font-heading text-sm font-bold text-[#1E1E1E] dark:text-gray-50">
                  Paso 3: Residencia y normalización territorial
                </h4>
                <p className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">
                  Datos declarados por la ciudadanía para trámites y programas territoriales de la
                  Alcaldía de Bogotá.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-4 text-xs sm:grid-cols-2 dark:border-gray-800 dark:bg-[#111827]">
              <div>
                <label
                  htmlFor="localidad-select"
                  className="mb-1 block font-heading font-semibold text-[#1E1E1E] dark:text-gray-50"
                >
                  Localidad
                </label>
                <select
                  id="localidad-select"
                  value={localidad}
                  onChange={(e) => setLocalidad(e.target.value)}
                  className="min-h-[40px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3 text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
                >
                  <option value="Kennedy">08 - Kennedy</option>
                  <option value="Suba">11 - Suba</option>
                  <option value="Bosa">07 - Bosa</option>
                  <option value="Engativá">10 - Engativá</option>
                  <option value="Teusaquillo">13 - Teusaquillo</option>
                  <option value="Ciudad Bolívar">19 - Ciudad Bolívar</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="direccion-input"
                  className="mb-1 block font-heading font-semibold text-[#1E1E1E] dark:text-gray-50"
                >
                  Dirección declarada
                </label>
                <input
                  id="direccion-input"
                  type="text"
                  value={direccion}
                  onChange={(e) => setDireccion(e.target.value)}
                  className="min-h-[40px] w-full rounded-[5px] border border-[#E5E7EB] bg-white px-3 text-[#1E1E1E] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50"
                />
              </div>
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="min-h-[40px] rounded-[5px] border border-[#E5E7EB] bg-white px-4 font-heading text-xs font-semibold text-[#1E1E1E] hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
              >
                Volver
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep(4)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[5px] bg-[#CC0E35] px-4 font-heading text-xs font-semibold text-white hover:bg-[#A60B2B] dark:bg-[#E11D48] dark:hover:bg-[#BE123C]"
              >
                <span>Siguiente: Consentimiento</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="mx-auto max-w-xl space-y-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />
              <div>
                <h4 className="font-heading text-sm font-bold text-[#1E1E1E] dark:text-gray-50">
                  Paso 4: Consentimiento informado y autorización de emisión
                </h4>
                <p className="mt-0.5 text-xs text-gray-600 dark:text-gray-400">
                  Aprobación bajo la Ley 1581 de 2012 y regla de credencial base única activa.
                </p>
              </div>
            </div>

            <div className="space-y-3 rounded-[6px] border border-[#E5E7EB] bg-[#F8F9FA] p-4 text-xs dark:border-gray-800 dark:bg-[#111827]">
              <label className="flex cursor-pointer items-start gap-2.5 rounded-[6px] border border-[#E5E7EB] bg-white p-3 dark:border-gray-800 dark:bg-[#111827]">
                <input
                  type="checkbox"
                  checked={consentAceptado}
                  onChange={(e) => setConsentAceptado(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#CC0E35]"
                />
                <span className="leading-relaxed text-[#1E1E1E] dark:text-gray-50">
                  Autorizo el tratamiento de mis datos personales conforme a la política de la
                  Alcaldía de Bogotá y la emisión de mi credencial en la Billetera Digital.
                </span>
              </label>

              <div className="rounded-[6px] border-l-2 border-[#CC0E35] bg-white p-3 dark:border-[#F43F5E] dark:bg-[#111827]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-heading font-bold text-[#1E1E1E] dark:text-gray-50">
                    <FileBadge className="h-4 w-4 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />
                    IssuanceAuthorization emitida
                  </span>
                  <code className="font-mono text-[11px] text-gray-600 dark:text-gray-400">auth_98f4e2...b71c</code>
                </div>
                <p className="mt-1 text-[11px] text-gray-600 dark:text-gray-400">
                  Autorización de un solo uso con vigencia de 15 minutos lista para reclamo OID4VCI.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="min-h-[40px] rounded-[5px] border border-[#E5E7EB] bg-white px-4 font-heading text-xs font-semibold text-[#1E1E1E] hover:bg-[#F8F9FA] dark:border-gray-800 dark:bg-[#111827] dark:text-gray-50 dark:hover:bg-gray-800"
              >
                Volver
              </button>
              <span className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-[#1E1E1E] dark:text-gray-50">
                <CheckCircle2 className="h-4 w-4 text-[#CC0E35] dark:text-[#F43F5E]" aria-hidden="true" />
                Enrolamiento completado
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Kyc4StepsWizard;
