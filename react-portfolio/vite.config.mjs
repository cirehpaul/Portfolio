import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createPortfolioChat } from './api/portfolio-chat.mjs'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['GEMINI_', 'PORTFOLIO_CHAT_ALLOWED_ORIGIN'])
  const chat = createPortfolioChat({
    apiKey: env.GEMINI_API_KEY,
    model: env.GEMINI_MODEL,
    allowedOrigin: env.PORTFOLIO_CHAT_ALLOWED_ORIGIN
  })
  const mountChat = (server) => {
    server.middlewares.use('/api/portfolio-chat', chat)
  }

  return {
    base: '/Portfolio/',
    plugins: [react(), { name: 'portfolio-chat', configureServer: mountChat, configurePreviewServer: mountChat }],
    publicDir: 'public'
  }
})
