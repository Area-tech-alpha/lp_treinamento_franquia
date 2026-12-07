/** DDDs válidos no Brasil (Anatel). */
export const BR_DDDS = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38, 41, 42, 43,
  44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68, 69, 71, 73, 74, 75, 77,
  79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99,
]);

/** Só os dígitos nacionais (máx. 11). Remove o DDI 55 quando colado/autopreenchido. */
export function phoneDigits(value: string): string {
  let d = value.replace(/\D/g, "");
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
  return d.slice(0, 11);
}

/** Máscara de WhatsApp: (00) 00000-0000 (ou (00) 0000-0000 para fixo) */
export function maskPhone(value: string): string {
  const d = phoneDigits(value);
  if (!d) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** Folga para colar "+55 (61) 99999-9999" (a máscara reduz a "(61) 99999-9999"). */
export const PHONE_MAX_LENGTH = 20;

/** 10 ou 11 dígitos, DDD real e celular (11 dígitos) começando com 9. */
export function isValidBrPhone(value: string): boolean {
  if (/[^\d\s()+-]/.test(value)) return false;
  const d = value.replace(/\D/g, "");
  if (d.length !== 10 && d.length !== 11) return false;
  if (!BR_DDDS.has(Number(d.slice(0, 2)))) return false;
  if (d.length === 11 && d[2] !== "9") return false;
  if (d.length === 10 && !/[2-5]/.test(d[2])) return false;
  return true;
}
