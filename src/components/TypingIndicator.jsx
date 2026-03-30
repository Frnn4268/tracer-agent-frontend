export default function TypingIndicator({ isSending }) {
  return (
    <div className="typing-indicator" style={{ display: isSending ? 'flex' : 'none' }}>
      <div className="typing-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <span>Generando respuesta del asistente</span>
    </div>
  );
}