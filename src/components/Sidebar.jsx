import { SUGGESTED_PROMPTS } from '../lib/chatConstants';

const CAPABILITIES = [
  {
    title: 'Troubleshooting guiado',
    description: 'Solicita verificaciones utiles antes de proponer una causa probable.',
  },
  {
    title: 'Paso a paso tecnico',
    description: 'Divide configuraciones largas en plan breve y una primera accion concreta.',
  },
  {
    title: 'Analisis de evidencia',
    description: 'Puede procesar capturas, DOCX, TXT y logs para sumar contexto a la conversacion.',
  },
  {
    title: 'Contraste web',
    description: 'Puede contrastar respuestas con documentacion publica confiable cuando la consulta lo requiera.',
  },
];

const SUPPORTED_ATTACHMENTS = [
  {
    title: 'Imagenes',
    description: 'PNG, JPG, JPEG y WEBP para analizar capturas de errores o topologias.',
  },
  {
    title: 'Documentos',
    description: 'DOCX, TXT, LOG, CFG y MD. El backend extrae el texto util para diagnostico.',
  },
];

export default function Sidebar({ onPromptSelect }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-scroll">
        <section className="brand">
          <div className="eyebrow">React + FastAPI + OpenRouter</div>
          <h1>Packet Tracer AI</h1>
          <p>Asistente para Packet Tracer con analisis guiado de topologias, salidas de consola, capturas y documentos tecnicos.</p>
        </section>

        <div className="sidebar-note">
          Describe el objetivo o adjunta evidencia. El asistente puede usar capturas de pantalla, archivos de Word y logs para mantener contexto tecnico entre mensajes.
        </div>

        <section>
          <h2 className="section-title">Capacidades</h2>
          <div className="capabilities">
            {CAPABILITIES.map((capability) => (
              <article className="capability" key={capability.title}>
                <strong>{capability.title}</strong>
                <span>{capability.description}</span>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="section-title">Adjuntos soportados</h2>
          <div className="attach-help">
            {SUPPORTED_ATTACHMENTS.map((attachment) => (
              <article className="attach-card" key={attachment.title}>
                <strong>{attachment.title}</strong>
                <span>{attachment.description}</span>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="section-title">Consultas sugeridas</h2>
          <div className="prompt-grid">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button className="prompt-chip" type="button" key={prompt} onClick={() => onPromptSelect(prompt)}>
                {prompt}
              </button>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
}