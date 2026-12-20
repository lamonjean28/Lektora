// Historia H5.2 · Log de operaciones con descriptores de archivo (Unidad 3).
import { mkdir, open } from 'node:fs/promises';
import path from 'node:path';
import { logger } from './logger.ts';

export type OperationLog = {
  write(entry: { action: string; entity: string; id?: number }): Promise<void>;
  close(): Promise<void>;
};

export async function openOperationLog(filePath: string): Promise<OperationLog> {
  // Asegura que la carpeta destino (ej. data/) exista antes de abrir el archivo
  await mkdir(path.dirname(filePath), { recursive: true });

  // Abre el archivo UNA sola vez en modo 'a' (append-only)
  const handle = await open(filePath, 'a');
  logger.debug(`Descriptor de log abierto (fd=${handle.fd}): ${filePath}`);

  let closed = false;

  return {
    async write(entry) {
      if (closed) {
        throw new Error('No se puede escribir: el descriptor del log ya fue cerrado');
      }
      const line = `${JSON.stringify({ timestamp: new Date().toISOString(), ...entry })}\n`;
      await handle.write(line, null, 'utf-8');
    },

    async close() {
      if (closed) return;
      closed = true;
      await handle.close();
      logger.debug(`Descriptor de log cerrado (fd=${handle.fd})`);
    },
  };
}