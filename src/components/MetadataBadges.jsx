import { formatValidationStatus } from '../lib/chatUtils';

export default function MetadataBadges({ metadata }) {
  if (!metadata) {
    return null;
  }

  return (
    <div className="message-metadata">
      <span className="meta-badge strong">{metadata.route_label || 'Ruta no definida'}</span>
      <span className="meta-badge">Auditoria: {formatValidationStatus(metadata.validation_status)}</span>
      {metadata.used_vision ? <span className="meta-badge">Analizo evidencia visual</span> : null}
      {metadata.used_web_validation ? (
        <span className="meta-badge">
          Contrastado con {metadata.web_sources?.length || 0} fuente{metadata.web_sources?.length === 1 ? '' : 's'}
        </span>
      ) : null}
      {!metadata.used_web_validation && metadata.web_validation_status === 'unavailable' ? (
        <span className="meta-badge">Contraste web no disponible</span>
      ) : null}
      {metadata.correction_attempted || (metadata.specialist_attempts || 1) > 1 ? (
        <span className="meta-badge">Reintento interno: {Math.max((metadata.specialist_attempts || 1) - 1, 1)}</span>
      ) : null}
      {metadata.synthesis_status === 'used' ? <span className="meta-badge">Sintesis didactica aplicada</span> : null}
    </div>
  );
}