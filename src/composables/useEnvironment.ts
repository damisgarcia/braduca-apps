/**
 * Composable para gerenciar variáveis de ambiente
 */
export function useEnvironment() {
  // URL do site Braduca
  const BRADUCA_WEB_URL =
    import.meta.env.VITE_BRADUCA_WEB_URL || "http://localhost:5000";

  // Ambiente atual
  const isDevelopment = import.meta.env.MODE === "development";
  const isProduction = import.meta.env.MODE === "production";

  // Função para obter URL completa com path
  const getBraducaUrl = (path: string = "") => {
    const baseUrl = BRADUCA_WEB_URL.endsWith("/")
      ? BRADUCA_WEB_URL.slice(0, -1)
      : BRADUCA_WEB_URL;

    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    return `${baseUrl}${cleanPath}`;
  };

  return {
    BRADUCA_WEB_URL,
    isDevelopment,
    isProduction,
    getBraducaUrl,
  };
}
