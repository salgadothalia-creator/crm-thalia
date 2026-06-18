"use client";

import React, { useState } from "react";
import { Check, ArrowRight, Zap, Users, TrendingUp, Mail } from "lucide-react";

export const dynamic = "force-dynamic";

export default function LandingPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
  });
  const [enviado, setEnviado] = useState(false);
  const [cargando, setCargando] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCargando(true);

    let intentos = 0;
    const maxIntentos = 3;

    const enviar = async (): Promise<boolean> => {
      try {
        const res = await fetch("/api/leads/captura", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (!res.ok) throw new Error("Error en servidor");

        setEnviado(true);
        setCargando(false);

        // Limpiar después de 5 segundos
        setTimeout(() => {
          setFormData({ nombre: "", email: "", telefono: "" });
          setEnviado(false);
        }, 5000);

        return true;
      } catch (error) {
        intentos++;
        if (intentos < maxIntentos) {
          // Reintentar con espera exponencial
          await new Promise((resolve) =>
            setTimeout(resolve, Math.pow(2, intentos) * 1000)
          );
          return enviar();
        }
        return false;
      }
    };

    const exito = await enviar();

    if (!exito) {
      setCargando(false);
      // Mostrar aviso pero guardar en localStorage como fallback
      localStorage.setItem("leadPendiente", JSON.stringify(formData));
      alert(
        "Hubo un problema al procesar tu solicitud, pero la guardamos. Reintentaremos en segundos."
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Navbar mínimo */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold">
              T
            </div>
            <span className="text-white font-bold">THALÍA</span>
          </div>
          <a href="/login" className="text-sm text-slate-300 hover:text-white transition-colors">
            Ingresar
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Vende más,{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              pierde menos
            </span>
          </h1>
          <p className="text-xl text-slate-300 mb-8">
            CRM diseñado para vendedores que no pueden perder clientes por falta de seguimiento.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              href="#captura"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
            >
              Empezar ahora gratis
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-colors"
            >
              Ver características
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 px-6 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            Todo lo que necesitas para vender más
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-lg bg-slate-700/50 border border-slate-600">
              <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Hoy te toca
              </h3>
              <p className="text-slate-300">
                Cada mañana ves exactamente a quién contactar. Sin excusas, sin olvidos.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-lg bg-slate-700/50 border border-slate-600">
              <div className="w-12 h-12 rounded-lg bg-green-600 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Dashboard de ventas
              </h3>
              <p className="text-slate-300">
                Meta vs. Real, pronóstico de cierre, velocidad diaria. Sabes si cierras mes.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-lg bg-slate-700/50 border border-slate-600">
              <div className="w-12 h-12 rounded-lg bg-purple-600 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Gestión completa
              </h3>
              <p className="text-slate-300">
                Clientes, embudo, pagos, agenda, seguimiento. Todo integrado en un lugar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-blue-400">56%</p>
              <p className="text-slate-300 mt-2">Del CRM está listo hoy</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-400">$0</p>
              <p className="text-slate-300 mt-2">Costo para empezar</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-blue-400">∞</p>
              <p className="text-slate-300 mt-2">Clientes sin límite</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Principal con Formulario */}
      <section id="captura" className="py-20 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Acceso inmediato
            </h2>
            <p className="text-blue-100 mb-8">
              Cuéntame sobre ti. En 60 segundos te mandamos las credenciales de acceso.
            </p>

            {enviado ? (
              <div className="space-y-4">
                <div className="p-4 bg-green-500/20 border border-green-500 rounded-lg">
                  <p className="text-green-100 font-semibold text-lg mb-2">
                    ✓ ¡Listo! Tu acceso está creado
                  </p>
                  <p className="text-green-100 text-sm">
                    Te contactaremos en menos de 24 horas con tus credenciales.
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-blue-100 text-sm">
                    ¿No quieres esperar? Escríbenos ya por WhatsApp:
                  </p>
                  <a
                    href={`https://wa.me/5215512345678?text=Hola%20Thalía,%20acabo%20de%20llenar%20el%20formulario%20y%20quiero%20empezar%20ya%20con%20el%20CRM.%20Mi%20nombre%20es%20${encodeURIComponent(formData.nombre)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
                  >
                    💬 Escríbeme por WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  name="nombre"
                  placeholder="Tu nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Tu email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <input
                  type="tel"
                  name="telefono"
                  placeholder="Tu teléfono (con código país ej: +5211234567890)"
                  value={formData.telefono}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <button
                  type="submit"
                  disabled={cargando}
                  className="w-full px-8 py-3 bg-white text-blue-600 rounded-lg font-bold hover:bg-blue-50 transition-colors disabled:opacity-50"
                >
                  {cargando ? "Creando tu acceso..." : "Acceso inmediato →"}
                </button>
                <p className="text-blue-100 text-xs">
                  Sin tarjeta de crédito. Sin spam. Datos seguros.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 px-6 bg-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-12">
            Incluye todo lo que necesitas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "👥 Gestión completa de clientes",
              "📊 Dashboard con métricas",
              "🔔 Alertas de seguimiento",
              "💰 Rastreo de pagos",
              "📅 Calendario de citas",
              "🔗 Embudo visual",
              "🔐 Seguridad empresarial",
              "📱 Responsive (móvil + desktop)",
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white text-center mb-12">
            Preguntas frecuentes
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                ¿Cuánto cuesta?
              </h3>
              <p className="text-slate-300">
                Gratis para empezar. Sin tarjeta de crédito. Versión pro después si lo necesitas.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                ¿Pierdo mis datos si lo dejo?
              </h3>
              <p className="text-slate-300">
                No. Tus datos son tuyos. Puedes exportar todo en cualquier momento.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                ¿Funciona en celular?
              </h3>
              <p className="text-slate-300">
                100%. Diseñado mobile-first. Accede desde el teléfono, tablet o compu.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">
                ¿Hay capacitación?
              </h3>
              <p className="text-slate-300">
                Sí. Cuando crees cuenta, te guiamos paso a paso. Es intuitivo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-6 text-center border-t border-slate-700">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-4">
            Empieza hoy, vende mañana
          </h2>
          <p className="text-slate-300 mb-8">
            5 minutos de setup. Acceso inmediato. Sin sorpresas.
          </p>
          <a
            href="#captura"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            Ir al formulario
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Métamarcas */}
      <head>
        <title>THALÍA SALGADO | CRM para Vendedores | Vende Más, Pierde Menos</title>
        <meta
          name="description"
          content="CRM completo para vendedores. Gestión de clientes, embudo, pagos, agenda. Sin perder ningún cliente. Gratis para empezar."
        />
        <meta property="og:title" content="THALÍA SALGADO | Vende Más, Pierde Menos" />
        <meta
          property="og:description"
          content="CRM diseñado para no perder clientes por falta de seguimiento. Todo integrado: clientes, embudo, pagos, agenda."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://thalia-crm.com" />
        <meta
          property="og:image"
          content="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=630&fit=crop"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="THALÍA SALGADO | Vende Más, Pierde Menos" />
        <meta
          name="twitter:description"
          content="CRM para vendedores. No pierdas más clientes."
        />
      </head>
    </div>
  );
}
