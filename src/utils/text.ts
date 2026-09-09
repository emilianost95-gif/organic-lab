/**
 * Normaliza texto para buscar: minúsculas y sin tildes.
 * "Ácido carboxílico" y "acido carboxilico" tienen que dar lo mismo.
 */
export function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/** ¿Alguno de los campos contiene el término buscado? */
export function matchesSearch(term: string, fields: (string | undefined)[]): boolean {
  const needle = normalize(term);
  if (!needle) return true;
  return fields.some((field) => field && normalize(field).includes(needle));
}
