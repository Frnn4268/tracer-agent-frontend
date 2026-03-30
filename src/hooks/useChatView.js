import { useEffect, useRef } from 'react';

export function useChatView(inputValue, messages) {
  const messagesRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    const textarea = inputRef.current;
    if (!textarea) {
      return;
    }

    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 176)}px`;
  }, [inputValue]);

  function focusInput() {
    inputRef.current?.focus();
  }

  return {
    focusInput,
    inputRef,
    messagesRef,
  };
}