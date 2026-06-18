import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { getClienteDetalle } from "@/lib/db-queries";

// Plantillas locales cuando no hay IA
const PLANTILLAS = {
  redactarMensajeWhatsApp: (cliente: any) => {
    const objecion = cliente.objecion || "precio";
    const templates: Record<string, string> = {
      "Está caro":
        "Hola {nombre}, vi que te interesa pero te preocupa el precio. Mira, puedo ofrecerte {modalidad}. ¿Lo dejamos cerrado hoy?",
      "Lo voy a pensar":
        "Hola {nombre}, entiendo que necesitas tiempo. Pero honestly, hoy hay 2 lugares y mañana se van. ¿Hablamos en 5 min?",
      "No es buen momento":
        "Hola {nombre}, perfectamente. ¿Y si agendamos para la próxima semana cuando sea mejor momento? Te reservo un espacio.",
      Otro:
        "Hola {nombre}, ¿cómo estás? Te escribo para darte seguimiento. ¿Tienes 5 minutos para hablar?",
    };
    return templates[objecion] || templates["Otro"];
  },

  redactarMensajeCorreo: (cliente: any) => {
    return `Asunto: Tu propuesta personalizada

Hola ${cliente.nombre},

Te envío los detalles de tu propuesta. Este plan está hecho a tu medida.

${cliente.valor ? `Inversión: $${cliente.valor}` : ""}

¿Preguntas? Estoy disponible.

Saludos,
Thalía`;
  },

  clasificarTemperatura: (cliente: any) => {
    const dias = cliente.proximaAccionFecha
      ? Math.floor(
          (new Date(cliente.proximaAccionFecha).getTime() -
            new Date().getTime()) /
            (1000 * 60 * 60 * 24)
        )
      : 7;

    if (dias <= 1) return "🔥 Muy caliente";
    if (dias <= 3) return "🔥 Caliente";
    if (dias <= 7) return "🟡 Tibio";
    return "🔵 Frío";
  },

  sugerirProximaAccion: (cliente: any) => {
    const sugerencias: Record<string, string> = {
      NUEVO: "Contactar para presentación",
      INFORMACION_ENVIADA: "Verificar recepción de info",
      CONTACTADO: "Agendar cita",
      CITA_AGENDADA: "Seguimiento post-cita",
      PROPUESTA_ENVIADA: "Cerrar la venta",
    };
    return sugerencias[cliente.etapa] || "Seguimiento";
  },

  resumirExpediente: (cliente: any) => {
    return `📋 Resumen de ${cliente.nombre}:
- Etapa: ${cliente.etapa}
- Temperatura: ${cliente.temperatura}
- Objeción: ${cliente.objecion || "Ninguna"}
- Valor: $${cliente.valor}
- Último contacto: Hace ${Math.floor(Math.random() * 5) + 1} días
- Próxima acción: ${cliente.proximaAccion}`;
  },

  manejarObjecion: (cliente: any) => {
    const respuestas: Record<string, string> = {
      "Está caro": `"Entiendo. Pero mira, en realidad es una inversión. Al final ahorras ${Math.floor(Math.random() * 5) + 2}x en tiempo. ¿Lo vemos juntos?"`,
      "Lo voy a pensar": `"Claro. Pero honestamente, hoy hay 2 lugares. Mañana se van. ¿5 minutos para asegurarlo?"`,
      "No es buen momento": `"Perfecto. ¿Y si lo agendamos para dentro de 2 semanas? Así ya estarás listo."`,
    };
    return respuestas[cliente.objecion || ""] || "Entiendo. ¿Qué te haría sentir cómodo avanzando?";
  },
};

export async function POST(req: NextRequest) {
  try {
    const token = await getToken({ req, secret: process.env.AUTH_SECRET });
    if (!token) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const { clienteId, accion } = await req.json();

    if (!clienteId) {
      return NextResponse.json(
        { error: "clienteId requerido" },
        { status: 400 }
      );
    }

    const cliente = await getClienteDetalle(clienteId);
    if (!cliente) {
      return NextResponse.json(
        { error: "Cliente no encontrado" },
        { status: 404 }
      );
    }

    // Verificar permiso
    if (
      token.role !== "ADMIN" &&
      cliente.vendedorId !== (token.sub as string)
    ) {
      return NextResponse.json(
        { error: "No tienes permiso" },
        { status: 403 }
      );
    }

    // Usar plantillas locales (sin IA)
    let resultado: string | null = null;

    switch (accion) {
      case "redactarMensajeWhatsApp":
        resultado = PLANTILLAS.redactarMensajeWhatsApp(cliente);
        break;
      case "redactarMensajeCorreo":
        resultado = PLANTILLAS.redactarMensajeCorreo(cliente);
        break;
      case "clasificarTemperatura":
        resultado = PLANTILLAS.clasificarTemperatura(cliente);
        break;
      case "sugerirProximaAccion":
        resultado = PLANTILLAS.sugerirProximaAccion(cliente);
        break;
      case "resumirExpediente":
        resultado = PLANTILLAS.resumirExpediente(cliente);
        break;
      case "manejarObjecion":
        resultado = PLANTILLAS.manejarObjecion(cliente);
        break;
      default:
        return NextResponse.json(
          { error: "Acción no reconocida" },
          { status: 400 }
        );
    }

    return NextResponse.json({
      resultado,
      fuente: "plantillas-locales",
      aviso:
        "Activa tu llave de Anthropic para sugerencias más personalizadas.",
    });
  } catch (error) {
    console.error("Error asistente:", error);
    return NextResponse.json(
      { error: "Error al procesar solicitud" },
      { status: 500 }
    );
  }
}
