export const MAX_ATTACHMENTS = 4;
export const MAX_FILE_SIZE = 4 * 1024 * 1024;
export const SUPPORTED_TEXT_EXTENSIONS = ['.txt', '.log', '.cfg', '.md'];
export const INITIAL_MESSAGE = '## Listo para trabajar\nPuedes describir el problema o adjuntar capturas, logs y documentos. Tambien puedes dejar el contraste web en automatico, forzarlo o desactivarlo para cada consulta antes de enviarla.';
export const RESEARCH_LABELS = {
  auto: 'Contraste web en modo automatico.',
  force: 'Se forzara el contraste web en esta consulta si no hay imagenes.',
  off: 'El contraste web estara desactivado en esta consulta.',
};
export const SUGGESTED_PROMPTS = [
  'Te voy a adjuntar una captura de un error de conectividad. Analizala y dime las causas probables.',
  'Voy a adjuntar un documento con el enunciado del laboratorio. Resume el objetivo y dame el plan inicial.',
  'No hay conectividad entre dos VLAN en Packet Tracer. Indica primero que verificaciones debo ejecutar.',
  'Explica como configurar OSPF en tres routers y desarrolla solo el paso 1 con comandos.',
  'Explica que diferencia hay entre OSPF y EIGRP y valida la respuesta contra documentacion publica confiable.',
];