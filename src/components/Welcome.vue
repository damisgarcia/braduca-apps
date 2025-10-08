<script setup lang="ts">
import { useEnvironment } from "../composables/useEnvironment";
import { useBrowserNavigation } from "../composables/useBrowserNavigation";
import { useMobileNavigation } from "../composables/useMobileNavigation";

const { BRADUCA_WEB_URL, isDevelopment, getBraducaUrl } = useEnvironment();
const { openInAppBrowser, getCurrentUserAgent } = useBrowserNavigation();
const { openMobileBrowser, getMobileUrl } = useMobileNavigation();

const browserAgent = getCurrentUserAgent().toLowerCase();
const loginUrl = getBraducaUrl("/users/sign_in");
const mobileLoginUrl = getMobileUrl("/users/sign_in");

const openBraducaWeb = async () => {
  await openInAppBrowser(BRADUCA_WEB_URL, {
    toolbarColor: "#16a34a", // Verde para site principal
    presentationStyle: "popover",
  });
};

const navigateToLogin = async () => {
  await openInAppBrowser(loginUrl, {
    toolbarColor: "#7c3aed", // Roxo para login
    presentationStyle: "popover",
  });
};

const navigateToMobileLogin = async () => {
  await openMobileBrowser("/users/sign_in", {
    toolbarColor: "#f59e0b", // Amarelo para mobile PWA
    presentationStyle: "popover",
  });
};
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <div class="container mx-auto px-4 py-8">
      <!-- Header -->
      <header class="text-center mb-12">
        <h1 class="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
          Braduca App
        </h1>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Aplicativo mobile desenvolvido com Vue 3, Tailwind CSS 4 e Capacitor
        </p>
        <div class="mt-4 space-y-1">
          <p class="text-sm text-gray-500">User Agent: {{ browserAgent }}</p>
          <p class="text-sm text-orange-600">
            📱 Custom UA: CapacitorBraduca/1.0.0
          </p>
          <p class="text-sm text-blue-600">
            🌐 Braduca URL: {{ BRADUCA_WEB_URL }}
          </p>
          <p class="text-sm text-green-600">
            🔧 Ambiente: {{ isDevelopment ? "Desenvolvimento" : "Produção" }}
          </p>
          <p class="text-sm text-purple-600">
            🔗 Login URL:
            <button
              @click="navigateToLogin"
              class="text-purple-700 underline hover:text-purple-900 transition-colors"
            >
              {{ loginUrl }}
            </button>
          </p>
          <p class="text-sm text-amber-600">
            📱 Mobile PWA URL:
            <button
              @click="navigateToMobileLogin"
              class="text-amber-700 underline hover:text-amber-900 transition-colors"
            >
              {{ mobileLoginUrl }}
            </button>
          </p>
        </div>
      </header>

      <!-- Main Content -->
      <main class="max-w-4xl mx-auto">
        <!-- Feature Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div
            class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div
              class="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4"
            >
              <svg
                class="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                ></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-800 mb-2">Vue 3</h3>
            <p class="text-gray-600">
              Framework progressivo com Composition API
            </p>
          </div>

          <div
            class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div
              class="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center mb-4"
            >
              <svg
                class="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z"
                ></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-800 mb-2">
              Tailwind CSS 4
            </h3>
            <p class="text-gray-600">Framework CSS utility-first moderno</p>
          </div>

          <div
            class="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div
              class="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4"
            >
              <svg
                class="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                ></path>
              </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-800 mb-2">Capacitor</h3>
            <p class="text-gray-600">Build nativo para iOS e Android</p>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="text-center space-y-4">
          <!-- Login Traditional (com cookie) -->
          <div class="flex flex-wrap justify-center gap-4">
            <button
              @click="navigateToLogin"
              class="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
            >
              🔐 Login Tradicional (Cookie)
            </button>
            <button
              @click="navigateToMobileLogin"
              class="bg-amber-600 hover:bg-amber-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
            >
              📱 Login Mobile PWA (Subdomínio)
            </button>
          </div>

          <!-- Outros botões -->
          <div class="flex flex-wrap justify-center gap-4">
            <button
              @click="openBraducaWeb"
              class="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
            >
              🌐 Abrir Site Braduca
            </button>
            <button
              class="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-6 rounded-lg transition-colors"
            >
              📚 Ver Docs
            </button>
          </div>
        </div>

        <!-- Status -->
        <div class="mt-12 text-center">
          <div
            class="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full"
          >
            <div class="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
            App funcionando com Vue 3 + Tailwind CSS 4
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
