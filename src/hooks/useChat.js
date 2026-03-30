import { useState } from 'react';
import { API_URL } from '../config';
import { INITIAL_MESSAGE, MAX_ATTACHMENTS, MAX_FILE_SIZE } from '../lib/chatConstants';
import { getCurrentTime, getFriendlyErrorMessage, isSupportedFile, readFileAsDataUrl } from '../lib/chatUtils';

export function useChat() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: INITIAL_MESSAGE,
      attachments: [],
      metadata: null,
      time: getCurrentTime(),
    },
  ]);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [pendingAttachments, setPendingAttachments] = useState([]);
  const [webResearchMode, setWebResearchMode] = useState('auto');
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [dragDepth, setDragDepth] = useState(0);

  async function processSelectedFiles(selectedFiles) {
    if (!selectedFiles.length) {
      return;
    }

    setError('');

    if (pendingAttachments.length + selectedFiles.length > MAX_ATTACHMENTS) {
      setError(`Solo puedes enviar hasta ${MAX_ATTACHMENTS} adjuntos por mensaje.`);
      return;
    }

    for (const file of selectedFiles) {
      if (!isSupportedFile(file)) {
        setError(`El archivo ${file.name} no esta soportado. Usa imagenes, DOCX, TXT, LOG, CFG o MD.`);
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        setError(`El archivo ${file.name} supera el limite de 4 MB.`);
        return;
      }
    }

    try {
      const newAttachments = [];
      for (const file of selectedFiles) {
        const dataUrl = await readFileAsDataUrl(file);
        newAttachments.push({
          name: file.name,
          mime_type: file.type || 'application/octet-stream',
          data_url: dataUrl,
        });
      }

      setPendingAttachments((current) => [...current, ...newAttachments]);
    } catch (caughtError) {
      setError(getFriendlyErrorMessage(caughtError));
    }
  }

  async function sendMessage(onSettled) {
    const text = inputValue.trim();
    if (!text && !pendingAttachments.length) {
      return;
    }

    setError('');

    const attachmentsToSend = pendingAttachments.map((attachment) => ({ ...attachment }));
    const messageForUi = text || 'Adjuntos enviados para analisis.';
    const userMessage = {
      role: 'user',
      content: messageForUi,
      attachments: attachmentsToSend,
      metadata: null,
      time: getCurrentTime(),
    };
    const nextConversationHistory = [
      ...conversationHistory,
      {
        role: 'user',
        content: text,
        attachments: attachmentsToSend,
      },
    ];

    setMessages((current) => [...current, userMessage]);
    setConversationHistory(nextConversationHistory);
    setInputValue('');
    setPendingAttachments([]);
    setIsSending(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextConversationHistory,
          options: { web_research_mode: webResearchMode },
        }),
      });

      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${await response.text()}`);
      }

      const data = await response.json();
      const assistantReply = data.reply;
      const assistantMetadata = data.metadata || null;

      setConversationHistory((current) => [
        ...current,
        { role: 'assistant', content: assistantReply, attachments: [] },
      ]);
      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          content: assistantReply,
          attachments: [],
          metadata: assistantMetadata,
          time: getCurrentTime(),
        },
      ]);
    } catch (caughtError) {
      console.error('Error:', caughtError);
      setError(getFriendlyErrorMessage(caughtError));
    } finally {
      setIsSending(false);
      onSettled?.();
    }
  }

  function removePendingAttachment(index) {
    setPendingAttachments((current) => current.filter((_, itemIndex) => itemIndex !== index));
  }

  return {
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
  };
}