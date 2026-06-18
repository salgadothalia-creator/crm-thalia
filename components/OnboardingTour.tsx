"use client";

import React, { useState } from "react";
import { X, ChevronRight, ChevronLeft } from "lucide-react";

interface Step {
  id: string;
  title: string;
  description: string;
  target?: string;
  position?: "top" | "bottom" | "left" | "right";
}

const STEPS: Step[] = [
  {
    id: "welcome",
    title: "¡Bienvenido a THALÍA!",
    description:
      "Tu nuevo sistema para gestionar clientes, cerrar ventas y NO dejar caer a nadie. En 3 minutos sabrás cómo funciona.",
    position: "bottom",
  },
  {
    id: "dashboard",
    title: "Tu Dashboard",
    description:
      "Aquí ves tus números: nuevos clientes, citas agendadas, clientes ganados, dinero cobrado y clientes en riesgo. Todo lo que importa en un vistazo.",
    target: "dashboard",
    position: "bottom",
  },
  {
    id: "clientes",
    title: "Lista de Clientes",
    description:
      "Todos tus contactos aquí. Filtra por etapa (Nuevo → Propuesta → Vendido), por temperatura (🔥 caliente, 🟡 tibio, 🔵 frío) o busca por nombre. Haz clic en cualquiera para abrir su expediente.",
    target: "clientes",
    position: "bottom",
  },
  {
    id: "seguimiento",
    title: "Hoy te toca",
    description:
      "Los clientes que NECESITAS contactar hoy. Los más calientes primero. Llama, WhatsApp o correo directo sin salir de aquí. Esto es lo que más dinero te trae.",
    target: "seguimiento",
    position: "bottom",
  },
  {
    id: "embudo",
    title: "Embudo de Ventas",
    description:
      "Visualiza TODO tu embudo: cuántos clientes hay en cada etapa, cuánto dinero está en juego en cada fase. Arrastrable para mover clientes entre etapas rápido.",
    target: "embudo",
    position: "bottom",
  },
  {
    id: "pagos",
    title: "Pagos y Cobros",
    description:
      "Registra cada pago que recibes. Ve cobrado vs. vencido vs. por cobrar. No pierdas dinero por desorganización. Alarma a los 2 días de vencido.",
    target: "pagos",
    position: "bottom",
  },
  {
    id: "finish",
    title: "¡Listo!",
    description:
      "Ya sabes lo básico. Ahora tómate 5 min para crear tu primer cliente o invita a tu equipo. Mañana mismo empezarás a ver resultados. 💪",
    position: "bottom",
  },
];

interface OnboardingTourProps {
  onComplete: () => void;
}

export const OnboardingTour: React.FC<OnboardingTourProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const step = STEPS[currentStep];
  const isLast = currentStep === STEPS.length - 1;

  const handleNext = async () => {
    if (isLast) {
      await finishOnboarding();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleClose = async () => {
    setIsVisible(false);
    await finishOnboarding();
  };

  const finishOnboarding = async () => {
    try {
      await fetch("/api/usuario/onboarding", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completado: true }),
      });
    } catch (error) {
      console.error("Error saving onboarding status:", error);
    }
    onComplete();
  };

  const targetElement = step.target ? document.querySelector(`[data-tour="${step.target}"]`) : null;
  const rect = targetElement?.getBoundingClientRect();

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-40 transition-opacity"
        onClick={handleClose}
      />

      {/* Spotlight / Highlight */}
      {rect && (
        <div
          className="fixed border-2 border-blue-500 rounded-lg pointer-events-none z-41 shadow-[0_0_0_9999px_rgba(0,0,0,0.4)]"
          style={{
            top: rect.top - 8,
            left: rect.left - 8,
            width: rect.width + 16,
            height: rect.height + 16,
          }}
        />
      )}

      {/* Modal */}
      <div
        className="fixed z-50 bg-white dark:bg-slate-800 rounded-lg shadow-2xl max-w-md"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-200 dark:border-slate-700">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {step.title}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Paso {currentStep + 1} de {STEPS.length}
            </p>
          </div>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            {step.description}
          </p>
        </div>

        {/* Progress bar */}
        <div className="h-1 bg-gray-200 dark:bg-slate-700">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{
              width: `${((currentStep + 1) / STEPS.length) * 100}%`,
            }}
          />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 gap-3">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Atrás
          </button>

          <div className="flex gap-1">
            {STEPS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentStep(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === currentStep
                    ? "bg-blue-600 w-6"
                    : "bg-gray-300 dark:bg-slate-600 hover:bg-gray-400 dark:hover:bg-slate-500"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            {isLast ? "Comenzar" : "Siguiente"}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
};
