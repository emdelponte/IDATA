// Âncora estável a partir de um nome: "Cosme Damião Cruz" -> "cosme-damiao-cruz".
export const slug = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
