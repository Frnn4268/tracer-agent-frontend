export default function ChatHeader({ statusText }) {
  return (
    <header className="topbar">
      <div className="title-wrap">
        <h2>Consola de asistencia</h2>
        <p>Combina conversacion, archivos y capturas para detectar fallos de red y proponer acciones concretas.</p>
      </div>
      <div className="status-pill">{statusText}</div>
    </header>
  );
}