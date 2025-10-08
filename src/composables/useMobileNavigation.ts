/**
 * Composable para navegação PWA usando subdomínio mobile.braduca.com.br
 */
import { Browser } from "@capacitor/browser";
import { Capacitor } from "@capacitor/core";
import { useEnvironment } from "./useEnvironment";

export function useMobileNavigation() {
  const { BRADUCA_WEB_URL } = useEnvironment();

  // Cria URL do subdomínio mobile para PWA
  const getMobileUrl = (path: string = "") => {
    const baseUrl = BRADUCA_WEB_URL.replace(
      "http://",
      "http://mobile."
    ).replace("https://", "https://mobile.");
    return `${baseUrl}${path}`;
  };

  const openMobileBrowser = async (
    path: string,
    options: {
      toolbarColor?: string;
      presentationStyle?: "fullscreen" | "popover";
    } = {}
  ) => {
    if (Capacitor.isNativePlatform()) {
      // Usa subdomínio mobile para PWA
      const mobileUrl = getMobileUrl(path);

      await Browser.open({
        url: mobileUrl,
        presentationStyle: options.presentationStyle || "popover",
        toolbarColor: options.toolbarColor || "#1976d2",
      });
    } else {
      // No navegador: usa subdomínio mobile também
      const mobileUrl = getMobileUrl(path);
      window.open(mobileUrl, "_blank");
    }
  };

  return {
    openMobileBrowser,
    getMobileUrl,
  };
}
