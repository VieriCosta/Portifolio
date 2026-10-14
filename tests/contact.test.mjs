import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

const source = await readFile(new URL('../src/lib/contact.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { sendContact } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);
const message = { name: 'Visitante', email: 'visitante@example.com', subject: 'Projeto', message: 'Vamos conversar.' };

test('envia JSON e reply-to ao endpoint e aceita resposta de sucesso', async () => {
  await sendContact('https://example.com/contact', message, { fetchImpl: async (url, options) => {
    assert.equal(url, 'https://example.com/contact');
    assert.equal(options.method, 'POST');
    assert.equal(options.headers['Content-Type'], 'application/json');
    assert.deepEqual(JSON.parse(options.body), { ...message, _replyto: message.email });
    return { ok: true };
  } });
});

test('rejeita falhas HTTP sem alterar a mensagem original', async () => {
  const snapshot = { ...message };
  await assert.rejects(sendContact('https://example.com/contact', message, { fetchImpl: async () => ({ ok: false }) }));
  assert.deepEqual(message, snapshot);
});

test('propaga falhas de rede', async () => {
  await assert.rejects(sendContact('https://example.com/contact', message, { fetchImpl: async () => { throw new Error('offline'); } }), /offline/);
});

test('aborta uma requisicao que excede o prazo', async () => {
  await assert.rejects(sendContact('https://example.com/contact', message, { timeoutMs: 5, fetchImpl: (_url, { signal }) => new Promise((_resolve, reject) => {
    signal.addEventListener('abort', () => reject(new Error('timeout')), { once: true });
  }) }), /timeout/);
});
