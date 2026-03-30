import AttachmentCard from './AttachmentCard';
import MetadataBadges from './MetadataBadges';
import WebSources from './WebSources';
import { getAttachmentKey, renderAssistantMessage } from '../lib/chatUtils';

export default function MessageBubble({ message }) {
  const isAssistant = message.role === 'assistant';

  return (
    <article className={`message-row ${message.role}`}>
      <div className="avatar">{isAssistant ? 'AI' : 'YO'}</div>
      <div className="bubble">
        <div className="bubble-header">
          <strong>{isAssistant ? 'Asistente' : 'Usuario'}</strong>
          <span>{message.time}</span>
        </div>
        <div className="message-content">
          {isAssistant ? (
            <div dangerouslySetInnerHTML={{ __html: renderAssistantMessage(message.content) }} />
          ) : (
            message.content
          )}
        </div>
        {isAssistant ? <MetadataBadges metadata={message.metadata} /> : null}
        {isAssistant ? <WebSources metadata={message.metadata} /> : null}
        {message.attachments?.length ? (
          <div className="message-attachments">
            {message.attachments.map((attachment) => (
              <AttachmentCard key={getAttachmentKey(attachment)} attachment={attachment} />
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}