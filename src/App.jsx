import ChatHeader from './components/ChatHeader';
import Composer from './components/Composer';
import MessageList from './components/MessageList';
import Sidebar from './components/Sidebar';
import TypingIndicator from './components/TypingIndicator';
import { useChat } from './hooks/useChat';
import { useChatView } from './hooks/useChatView';

export default function App() {
  const {
    dragDepth,
    error,
    inputValue,
    isSending,
    messages,
    pendingAttachments,
    processSelectedFiles,
    removePendingAttachment,
    sendMessage,
    setDragDepth,
    setInputValue,
    setWebResearchMode,
    webResearchMode,
  } = useChat();
  const { focusInput, inputRef, messagesRef } = useChatView(inputValue, messages);

  const hasOnlyInitialMessage = messages.length === 1 && messages[0].role === 'assistant';
  const statusText = isSending ? 'Consultando' : 'Conectado';

  return (
    <div className="layout">
      <Sidebar
        onPromptSelect={(prompt) => {
          setInputValue(prompt);
          focusInput();
        }}
      />

      <main className="chat-panel">
        <ChatHeader statusText={statusText} />
        <MessageList hasOnlyInitialMessage={hasOnlyInitialMessage} messages={messages} messagesRef={messagesRef} />
        <TypingIndicator isSending={isSending} />
        <Composer
          dragDepth={dragDepth}
          error={error}
          inputRef={inputRef}
          inputValue={inputValue}
          isSending={isSending}
          onDropFiles={async (event) => {
            event.preventDefault();
            setDragDepth(0);
            await processSelectedFiles(Array.from(event.dataTransfer?.files || []));
          }}
          onFilesSelected={async (event) => {
            const selectedFiles = Array.from(event.target.files || []);
            event.target.value = '';
            await processSelectedFiles(selectedFiles);
          }}
          onInputChange={(event) => setInputValue(event.target.value)}
          onInputKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              void sendMessage(focusInput);
            }
          }}
          onModeChange={setWebResearchMode}
          onRemoveAttachment={removePendingAttachment}
          onSend={() => void sendMessage(focusInput)}
          pendingAttachments={pendingAttachments}
          setDragDepth={setDragDepth}
          webResearchMode={webResearchMode}
        />
      </main>
    </div>
  );
}