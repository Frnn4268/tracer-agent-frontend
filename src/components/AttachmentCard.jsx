import { attachmentIcon, formatMimeType } from '../lib/chatUtils';

export default function AttachmentCard({ attachment, removable = false, onRemove }) {
  return (
    <div className={removable ? 'pending-attachment' : 'attachment-card'}>
      <div className="attachment-meta">
        <div className="attachment-icon">{attachmentIcon(attachment)}</div>
        <div className="attachment-text">
          <div className="attachment-name">{attachment.name}</div>
          <div className="attachment-type">{formatMimeType(attachment.mime_type, attachment.name)}</div>
        </div>
      </div>
      {attachment.mime_type.startsWith('image/') ? (
        <img className="attachment-image" src={attachment.data_url} alt={attachment.name} />
      ) : null}
      {removable ? (
        <button type="button" onClick={onRemove} aria-label={`Quitar ${attachment.name}`}>
          x
        </button>
      ) : null}
    </div>
  );
}