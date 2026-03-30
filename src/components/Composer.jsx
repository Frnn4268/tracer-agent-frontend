import AttachmentCard from './AttachmentCard';
import { MAX_ATTACHMENTS, RESEARCH_LABELS } from '../lib/chatConstants';
import { getAttachmentKey } from '../lib/chatUtils';

export default function Composer({
  dragDepth,
  error,
  inputRef,
  inputValue,
  isSending,
  onDropFiles,
  onFilesSelected,
  onInputChange,
  onInputKeyDown,
  onModeChange,
  onRemoveAttachment,
  onSend,
  pendingAttachments,
  setDragDepth,
  webResearchMode,
}) {
  return (
    <>
      <div className={`error-banner ${error ? 'visible' : ''}`}>{error}</div>

      <footer className="composer">
        <div className="research-toolbar">
          <span className="research-label">{RESEARCH_LABELS[webResearchMode] || RESEARCH_LABELS.auto}</span>
          <div className="research-toggle" role="group" aria-label="Modo de contraste web">
            {['auto', 'force', 'off'].map((mode) => (
              <button
                type="button"
                key={mode}
                data-research-mode={mode}
                className={webResearchMode === mode ? 'active' : ''}
                onClick={() => onModeChange(mode)}
              >
                {mode === 'auto' ? 'Auto' : mode === 'force' ? 'Forzar' : 'Desactivar'}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`composer-shell ${dragDepth > 0 ? 'active' : ''}`}
          onDragEnter={(event) => {
            event.preventDefault();
            setDragDepth((value) => value + 1);
          }}
          onDragOver={(event) => {
            event.preventDefault();
          }}
          onDragLeave={(event) => {
            event.preventDefault();
            setDragDepth((value) => Math.max(value - 1, 0));
          }}
          onDrop={onDropFiles}
        >
          <div className="composer-input-stack">
            <textarea
              ref={inputRef}
              rows="1"
              placeholder="Describe la topologia, el error o la configuracion que necesitas en Packet Tracer"
              value={inputValue}
              disabled={isSending}
              onChange={onInputChange}
              onKeyDown={onInputKeyDown}
            />
            <div className="pending-attachments">
              {pendingAttachments.map((attachment, index) => (
                <AttachmentCard
                  key={getAttachmentKey(attachment)}
                  attachment={attachment}
                  removable
                  onRemove={() => onRemoveAttachment(index)}
                />
              ))}
            </div>
            <div className="composer-inline-hint">Arrastra archivos aqui o usa Adjuntar. Hasta {MAX_ATTACHMENTS} adjuntos de 4 MB.</div>
          </div>

          <div className="composer-actions">
            <label className="attach-trigger-icon" htmlFor="fileInput" aria-label="Adjuntar archivos" title="Adjuntar archivos">
              <span aria-hidden="true">+</span>
              <input
                id="fileInput"
                type="file"
                multiple
                accept=".docx,.txt,.log,.cfg,.md,image/png,image/jpeg,image/jpg,image/webp"
                onChange={onFilesSelected}
              />
            </label>
            <button className="send-button" type="button" disabled={isSending} onClick={onSend}>
              Enviar consulta
            </button>
          </div>
        </div>

        <div className="composer-meta">
          <span>Enter para enviar. Shift + Enter para nueva linea. El area de escritura tambien acepta drag and drop.</span>
        </div>
      </footer>
    </>
  );
}