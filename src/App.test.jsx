import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

describe('App', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renderiza la consola principal', () => {
    render(<App />);

    expect(screen.getByText('Packet Tracer AI')).toBeInTheDocument();
    expect(screen.getByText('Consola de asistencia')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Enviar consulta' })).toBeInTheDocument();
  });

  it('carga un prompt sugerido en el textarea', () => {
    render(<App />);

    fireEvent.click(
      screen.getAllByRole('button', {
        name: 'Te voy a adjuntar una captura de un error de conectividad. Analizala y dime las causas probables.',
      })[0]
    );

    expect(screen.getAllByPlaceholderText('Describe la topologia, el error o la configuracion que necesitas en Packet Tracer')[0]).toHaveValue(
      'Te voy a adjuntar una captura de un error de conectividad. Analizala y dime las causas probables.'
    );
  });

  it('envia un mensaje y renderiza la respuesta del backend', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        reply: '## Diagnostico\nTodo correcto.',
        metadata: null,
      }),
    });
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);

    fireEvent.change(screen.getAllByPlaceholderText('Describe la topologia, el error o la configuracion que necesitas en Packet Tracer')[0], {
      target: { value: 'Prueba de conectividad' },
    });
    fireEvent.click(screen.getAllByRole('button', { name: 'Enviar consulta' })[0]);

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    expect(await screen.findByRole('heading', { name: 'Diagnostico' })).toBeInTheDocument();
    expect(await screen.findByText(/Todo correcto\./)).toBeInTheDocument();
  });
});