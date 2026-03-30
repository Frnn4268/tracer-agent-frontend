import DOMPurify from 'dompurify';
import { marked } from 'marked';
import { API_URL } from '../config';
import { SUPPORTED_TEXT_EXTENSIONS } from './chatConstants';

marked.setOptions({
  gfm: true,
  breaks: true,
});

export function getFriendlyErrorMessage(error) {
  const message = error instanceof Error ? error.message : String(error);

  if (message.includes('OPENROUTER_API_KEY')) {
    return 'El backend esta activo, pero falta configurar OPENROUTER_API_KEY.';
  }

  if (message.includes('Ninguno de los modelos configurados devolvio contenido util') || message.includes('Ninguno de los modelos configurados devolvió contenido útil')) {
    return message;
  }

  if (message.includes('OpenRouter devolvió un error HTTP')) {
    return message;
  }

  if (message.includes('Failed to fetch')) {
    return `No fue posible llegar al backend en ${API_URL}. Verifica que FastAPI este activo y que CORS permita este origen.`;
  }

  return `No fue posible comunicarse con el backend. Verifica que FastAPI este activo en ${API_URL}.`;
}

export function getCurrentTime() {
  return new Intl.DateTimeFormat('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());
}

export function formatMimeType(mimeType, name) {
  if (mimeType.startsWith('image/')) {
    return 'Imagen';
  }

  if (mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || name.toLowerCase().endsWith('.docx')) {
    return 'DOCX';
  }

  return 'Texto';
}

export function attachmentIcon(attachment) {
  if (attachment.mime_type.startsWith('image/')) {
    return 'IMG';
  }

  if (attachment.mime_type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || attachment.name.toLowerCase().endsWith('.docx')) {
    return 'DOC';
  }

  return 'TXT';
}

export function formatValidationStatus(status) {
  switch (status) {
    case 'validated':
      return 'Validado';
    case 'revised':
      return 'Revisado';
    case 'needs_clarification':
      return 'Falta contexto';
    default:
      return 'Sin auditoria';
  }
}

export function isSupportedFile(file) {
  const name = file.name.toLowerCase();
  const mime = (file.type || '').toLowerCase();

  if (mime.startsWith('image/')) {
    return true;
  }

  if (mime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || name.endsWith('.docx')) {
    return true;
  }

  return SUPPORTED_TEXT_EXTENSIONS.some((extension) => name.endsWith(extension)) || mime.startsWith('text/');
}

export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error(`No se pudo leer el archivo ${file.name}.`));
    reader.readAsDataURL(file);
  });
}

export function renderAssistantMessage(content) {
  const rawHtml = marked.parse(content);
  return DOMPurify.sanitize(rawHtml);
}

export function getAttachmentKey(attachment) {
  return `${attachment.name}-${attachment.data_url.slice(0, 24)}`;
}