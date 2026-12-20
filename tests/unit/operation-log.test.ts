import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { openOperationLog } from '../../src/shared/operation-log.ts';

let tempDir: string | undefined;

afterEach(async () => {
  if (tempDir) {
    await rm(tempDir, { recursive: true, force: true });
    tempDir = undefined;
  }
});

describe('OperationLog (H5.2)', () => {
  it('escribe líneas JSON en modo append-only y cierra el descriptor', async () => {
    tempDir = await mkdtemp(path.join(tmpdir(), 'lektora-log-'));
    const logPath = path.join(tempDir, 'data', 'operaciones.log');

    const log = await openOperationLog(logPath);
    await log.write({ action: 'CREATE', entity: 'books', id: 1 });
    await log.write({ action: 'UPDATE', entity: 'books', id: 1 });
    await log.write({ action: 'DELETE', entity: 'books', id: 1 });
    await log.close();

    const content = await readFile(logPath, 'utf-8');
    const lines = content.trim().split('\n');
    expect(lines).toHaveLength(3);

    const first = JSON.parse(lines[0]!);
    expect(first).toMatchObject({ action: 'CREATE', entity: 'books', id: 1 });
    expect(typeof first.timestamp).toBe('string');

    // No debe permitir escribir después de cerrar el descriptor
    await expect(log.write({ action: 'CREATE', entity: 'books', id: 2 })).rejects.toThrow();
  });

  it('cerrar dos veces seguidas es seguro (idempotente)', async () => {
    tempDir = await mkdtemp(path.join(tmpdir(), 'lektora-log-'));
    const logPath = path.join(tempDir, 'operaciones.log');

    const log = await openOperationLog(logPath);
    await log.close();
    await expect(log.close()).resolves.toBeUndefined();
  });
});