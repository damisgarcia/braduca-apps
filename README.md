# 🚀 Braduca Mobile App

Aplicativo mobile desenvolvido com **Vue 3**, **Tailwind CSS 4** e **Capacitor** para iOS e Android.

## 🛠️ Tecnologias

- **Vue 3** - Framework progressivo com Composition API
- **Tailwind CSS 4** - Framework CSS utility-first moderno
- **Capacitor** - Build nativo para iOS e Android
- **TypeScript** - Tipagem estática
- **Vite** - Build tool rápido

## 🚀 Scripts de Desenvolvimento

### 🔧 Desenvolvimento

```bash
# Servidor de desenvolvimento (usa .env.development)
bun run dev

# Build para desenvolvimento
bun run build:dev

# Sync Capacitor com build de desenvolvimento
bun run sync:dev
```

### 🌐 Produção

```bash
# Servidor em modo produção (usa .env.production ou .env)
bun run start

# Build para produção
bun run build

# Sync Capacitor com build de produção
bun run sync
```

### 📱 Mobile

```bash
# Abrir projeto Android
bun run android

# Preview do build
bun run preview
```

## 🌍 Variáveis de Ambiente

### `.env` (Padrão/Produção)

```env
VITE_BRADUCA_WEB_URL=https://braduca.com.br
```

### `.env.development` (Desenvolvimento)

```env
VITE_BRADUCA_WEB_URL=http://172.20.10.2:5000
```

### `.env.production` (Produção Explícita)

```env
VITE_BRADUCA_WEB_URL=https://braduca.com.br
```

## 💻 Uso no Código

```typescript
import { useEnvironment } from "./composables/useEnvironment";

const {
  BRADUCA_WEB_URL, // URL configurada
  isDevelopment, // true se estiver em dev
  getBraducaUrl, // função para URLs completas
} = useEnvironment();

// Exemplos de uso:
const apiUrl = getBraducaUrl("/api/users");
const homeUrl = getBraducaUrl(); // URL base
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes Vue
├── composables/         # Composables (useEnvironment)
├── css/                # Estilos (Tailwind CSS)
├── assets/             # Recursos estáticos
├── App.vue             # Componente raiz
├── main.ts             # Ponto de entrada
└── index.html          # HTML base
```

## 🚀 Quick Start

1. **Clone o repositório**

   ```bash
   git clone <repo-url>
   cd mobile-apps
   ```

2. **Instale as dependências**

   ```bash
   bun install
   ```

3. **Configure as variáveis de ambiente**

   - Edite `.env.development` com o IP do seu WSL se necessário

4. **Execute em desenvolvimento**

   ```bash
   bun run dev
   ```

5. **Para build Android**
   ```bash
   bun run sync:dev  # Para desenvolvimento
   bun run sync      # Para produção
   bun run android   # Abrir Android Studio
   ```

## 🌟 Funcionalidades

- ✅ Vue 3 com Composition API
- ✅ Tailwind CSS 4 configurado
- ✅ TypeScript completo
- ✅ Variáveis de ambiente por modo
- ✅ Detecção de ambiente (dev/prod)
- ✅ Capacitor para builds nativos
- ✅ Hot reload em desenvolvimento
