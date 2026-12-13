const formateadorSoles = new Intl.NumberFormat("es-PE", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** "150" -> "150.00", "2340" -> "2,340.00" -- sin el símbolo "S/", eso lo agrega quien lo use (a veces va separado en el layout). */
export function formatSoles(monto: number): string {
  return formateadorSoles.format(monto);
}

const ESTADOS_DE_CREDITO: Record<string, string> = {
  ACTIVO: "Activo",
  LIQUIDADO: "Liquidado",
  REFINANCIADO: "Refinanciado",
  EN_PROCESO_JUDICIAL: "En proceso judicial",
  CASTIGADO: "Castigado",
};

/** El estado del crédito en palabras; un valor que no es de crédito (formalización, solicitud) pasa tal cual. */
export function etiquetaDeEstado(estado: string): string {
  return ESTADOS_DE_CREDITO[estado] ?? estado;
}
