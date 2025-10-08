/**
 * Composable para gerenciar navegação com User Agent customizado
 */
import { Browser } from "@capacitor/browser";
import { Capacitor } from "@capacitor/core";

export function useBrowserNavigation() {
  // User Agent customizado
  const CUSTOM_USER_AGENT = "CapacitorBraduca/1.0.0";

  const openInAppBrowser = async (
    url: string,
    options: {
      toolbarColor?: string;
      presentationStyle?: "fullscreen" | "popover";
    } = {}
  ) => {
    if (Capacitor.isNativePlatform()) {
      // Solução: Usar Cookie persistente para identificação
      const separator = url.includes("?") ? "&" : "?";
      const cookieValue = btoa(
        `{"app":"CapacitorBraduca","version":"1.0.0","timestamp":${Date.now()}}`
      );

      // URL que define cookie de identificação
      const urlWithCookie = `${url}${separator}set_capacitor_cookie=${cookieValue}&app_source=capacitor`;

      await Browser.open({
        url: urlWithCookie,
        presentationStyle: options.presentationStyle || "popover",
        toolbarColor: options.toolbarColor || "#1976d2",
      });
    } else {
      // No navegador web: abre em nova aba
      window.open(url, "_blank");
    }
  };

  const getCurrentUserAgent = (): string => {
    const baseAgent = navigator.userAgent;
    return Capacitor.isNativePlatform()
      ? `${baseAgent} ${CUSTOM_USER_AGENT}`
      : baseAgent;
  };

  return {
    openInAppBrowser,
    getCurrentUserAgent,
    CUSTOM_USER_AGENT,
  };
}
