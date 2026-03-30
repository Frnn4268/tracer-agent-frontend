import EmptyState from './EmptyState';
import MessageBubble from './MessageBubble';

export default function MessageList({ hasOnlyInitialMessage, messages, messagesRef }) {
  return (
    <section className="messages" ref={messagesRef}>
      {hasOnlyInitialMessage ? <EmptyState /> : null}
      {messages.map((message, index) => (
        <MessageBubble key={`${message.role}-${index}-${message.time}`} message={message} />
      ))}
    </section>
  );
}