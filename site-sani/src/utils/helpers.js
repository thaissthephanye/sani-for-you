import { GRADIENTS } from '../data/storeData';

export function formatBRL(value) {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function normalizeText(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function parsePrice(value) {
  const cleaned = String(value || '')
    .replace(/R\$/gi, '')
    .replace(/\s+/g, '')
    .replace(/\./g, '')
    .replace(',', '.');
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : 0;
}

export function parseCSV(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (ch === '"' && inQuotes && next === '"') {
      cell += '"';
      i++;
    } else if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      row.push(cell.trim());
      cell = '';
    } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (ch === '\r' && next === '\n') i++;
      row.push(cell.trim());
      if (row.some((c) => c !== '')) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  row.push(cell.trim());
  if (row.some((c) => c !== '')) rows.push(row);
  return rows;
}

export function mapSheetRowsToProducts(rows) {
  if (!rows || rows.length < 2) return [];

  const headers = rows[0].map((h) => normalizeText(h));
  const findCol = (names) => headers.findIndex((h) => names.some((n) => h.includes(n)));

  const colProduto = findCol(['produto', 'nome']);
  const colCategoria = findCol(['categoria']);
  const colEstoque = findCol(['estoque']);
  const colPreco = findCol(['preco praticado', 'preco']);
  const colSelo = findCol(['selo']);
  const colDesc = findCol(['descricao', 'descri']);
  const colTamanhos = findCol(['tamanho']);
  const colCor = findCol(['cor']);
  const colImagem = findCol(['imagem', 'foto']);

  const mapped = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const name = colProduto >= 0 ? (r[colProduto] || '').trim() : '';
    if (!name) continue;

    const stockRaw = colEstoque >= 0 ? String(r[colEstoque] || '').trim() : '1';
    const stockNum = Number(stockRaw.replace(',', '.'));
    if (colEstoque >= 0 && stockRaw !== '' && Number.isFinite(stockNum) && stockNum <= 0) {
      continue;
    }

    const price = colPreco >= 0 ? parsePrice(r[colPreco]) : 0;
    const rawCategory = colCategoria >= 0 ? normalizeText(r[colCategoria]) : 'outros';
    const sizesRaw = colTamanhos >= 0 ? (r[colTamanhos] || '').trim() : 'P,M,G';
    const sizes = sizesRaw
      ? sizesRaw.split(/[,;/]+/).map((s) => s.trim().toUpperCase()).filter(Boolean)
      : ['P', 'M', 'G'];

    mapped.push({
      id: i,
      name,
      category: rawCategory || 'outros',
      badge: colSelo >= 0 ? (r[colSelo] || '').trim() : '',
      price,
      description: colDesc >= 0 ? (r[colDesc] || '').trim() : '',
      sizes,
      colorLabel: colCor >= 0 ? (r[colCor] || '').trim() : '',
      image: colImagem >= 0 ? (r[colImagem] || '').trim() : '',
      gradient: GRADIENTS[(i - 1) % GRADIENTS.length],
    });
  }
  return mapped;
}