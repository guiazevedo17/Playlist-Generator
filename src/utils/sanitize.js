/**
 * Sanitiza um item de texto extraído de uma mensagem de IA para uso em uma playlist.
 * Remove prefixos, aspas, pontuações, espaços e caracteres especiais.
 */
export function sanitizeSongTitle(item) {
  if (typeof item !== "string") return "";

  return item
    .normalize("NFKD") // Normaliza acentos e caracteres compostos
    .replace(/^[\s"'`~\-•–—\d.)(,:;>•[\]]+/u, "") // Remove prefixos (bullets, números, pontuações, aspas)
    .replace(/["'`]+$/u, "") // Remove aspas no final
    .trim(); // Remove espaços extras
}
