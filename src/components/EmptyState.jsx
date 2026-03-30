export default function EmptyState() {
  return (
    <div className="empty-state">
      <h3>Empieza con contexto tecnico util</h3>
      <p>Puedes escribir el problema, pegar salidas de comandos o adjuntar evidencias. Si incluyes una captura o un documento, el backend lo agrega al contexto del modelo para mejorar el diagnostico.</p>
      <ul>
        <li>Topologias y configuraciones iniciales</li>
        <li>Capturas de errores y mensajes de consola</li>
        <li>Documentos Word con enunciados o requisitos</li>
        <li>Logs, TXT y fragmentos de configuracion</li>
      </ul>
    </div>
  );
}