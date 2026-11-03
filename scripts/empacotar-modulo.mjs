// Gera dist/mundo-tech-<módulo>.zip: a plataforma e só o módulo pedido, pronto para baixar e usar.
// Uso: node scripts/empacotar-modulo.mjs html
//      node scripts/empacotar-modulo.mjs --todos
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LEIA_ME = `MUNDO TECH

Como começar:
1. Descompacte esta pasta.
2. Dê dois cliques no arquivo index.html.
3. Escolha uma aula. Não precisa de internet nem de instalar nada.

Seu progresso fica salvo no navegador deste computador.
`;

function lerCatalogo() {
  const contexto = { MundoTech: {} };
  vm.runInNewContext(fs.readFileSync(path.join(raiz, 'modulos/catalogo.js'), 'utf8'), contexto);
  return contexto.MundoTech.catalogo;
}

function listarArquivos(pasta) {
  return fs.readdirSync(path.join(raiz, pasta), { withFileTypes: true }).flatMap((item) => {
    const caminho = pasta + '/' + item.name;
    return item.isDirectory() ? listarArquivos(caminho) : [caminho];
  });
}

const tabelaCrc = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(dados) {
  let c = 0xffffffff;
  for (const byte of dados) c = tabelaCrc[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function gerarZip(arquivos) {
  const partes = [];
  const central = [];
  let posicao = 0;
  for (const { nome, dados } of arquivos) {
    const nomeBytes = Buffer.from(nome, 'utf8');
    const comprimido = zlib.deflateRawSync(dados, { level: 9 });
    const crc = crc32(dados);

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6); // nomes em UTF-8
    local.writeUInt16LE(8, 8); // deflate
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(comprimido.length, 18);
    local.writeUInt32LE(dados.length, 22);
    local.writeUInt16LE(nomeBytes.length, 26);
    partes.push(local, nomeBytes, comprimido);

    const entrada = Buffer.alloc(46);
    entrada.writeUInt32LE(0x02014b50, 0);
    entrada.writeUInt16LE(20, 4);
    entrada.writeUInt16LE(20, 6);
    entrada.writeUInt16LE(0x0800, 8);
    entrada.writeUInt16LE(8, 10);
    entrada.writeUInt32LE(crc, 16);
    entrada.writeUInt32LE(comprimido.length, 20);
    entrada.writeUInt32LE(dados.length, 24);
    entrada.writeUInt16LE(nomeBytes.length, 28);
    entrada.writeUInt32LE(posicao, 42);
    central.push(entrada, nomeBytes);

    posicao += local.length + nomeBytes.length + comprimido.length;
  }
  const centralBuffer = Buffer.concat(central);
  const fim = Buffer.alloc(22);
  fim.writeUInt32LE(0x06054b50, 0);
  fim.writeUInt16LE(arquivos.length, 8);
  fim.writeUInt16LE(arquivos.length, 10);
  fim.writeUInt32LE(centralBuffer.length, 12);
  fim.writeUInt32LE(posicao, 16);
  return Buffer.concat([...partes, centralBuffer, fim]);
}

function empacotar(id, catalogo) {
  if (!catalogo.some((m) => m.id === id && m.estado === 'disponivel')) {
    throw new Error(`O módulo "${id}" não está disponível em modulos/catalogo.js`);
  }
  // No pacote, os outros módulos prontos aparecem com a opção de baixar.
  const catalogoDoPacote = catalogo.map((m) => (m.estado === 'disponivel' && m.id !== id ? { ...m, estado: 'nao-baixado' } : m));
  const pasta = `mundo-tech-${id}/`;
  const texto = (conteudo) => Buffer.from(conteudo, 'utf8');

  const caminhos = ['index.html', 'modulo.html', 'aula.html', 'LICENSE', 'LICENCA-CONTEUDO.md', ...listarArquivos('nucleo'), ...listarArquivos('modulos/' + id)];
  const arquivos = caminhos
    .filter((c) => c !== 'nucleo/verificar.js')
    .map((c) => ({ nome: pasta + c, dados: fs.readFileSync(path.join(raiz, c)) }));
  arquivos.push({ nome: pasta + 'modulos/catalogo.js', dados: texto('MundoTech.catalogo = ' + JSON.stringify(catalogoDoPacote, null, 2) + ';\n') });
  arquivos.push({ nome: pasta + 'LEIA-ME.txt', dados: texto(LEIA_ME) });

  fs.mkdirSync(path.join(raiz, 'dist'), { recursive: true });
  const destino = path.join(raiz, 'dist', `mundo-tech-${id}.zip`);
  const zip = gerarZip(arquivos);
  fs.writeFileSync(destino, zip);
  console.log(`${path.relative(raiz, destino)}: ${arquivos.length} arquivos, ${(zip.length / 1024).toFixed(0)} KB`);
}

const catalogo = lerCatalogo();
const pedido = process.argv[2];
if (!pedido) {
  console.error('Informe o módulo. Ex.: node scripts/empacotar-modulo.mjs html');
  process.exit(1);
}
const ids = pedido === '--todos' ? catalogo.filter((m) => m.estado === 'disponivel').map((m) => m.id) : [pedido];
ids.forEach((id) => empacotar(id, catalogo));
