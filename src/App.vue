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
        <div class="text-center space-x-4">
          <button
            @click="showAlert"
            class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
          >
            Testar Funcionalidade
          </button>
          <button
            class="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-6 rounded-lg transition-colors"
          >
            Ver Docs
          </button>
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

<script setup lang="ts">
const showAlert = () => {
  alert("Vue 3 + Tailwind CSS 4 funcionando perfeitamente! 🎉");
};
</script>
