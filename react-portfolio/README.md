# Cire Paul Cruz’s portfolio

Run `npm ci` and `npm run dev` to preview the site locally. Vite serves the portfolio at `/Portfolio/`.

## Portfolio chatbot

Set `GEMINI_API_KEY` in `.env.local` or in the server environment and restart Vite to enable general chat. Use a current private Gemini API key. Variables prefixed with `VITE_` are public browser configuration.

The chat endpoint accepts `POST /api/portfolio-chat` with a JSON `messages` array. Provide up to nine alternating `user` and `model` messages, each with `role` and `text`, beginning and ending with a `user` message. On success the endpoint returns a JSON `answer`. The widget can answer portfolio questions from the site data when the model is unavailable.

GitHub Pages serves the static portfolio. For general chat there, host `api/portfolio-chat.mjs` on a Node function host such as Vercel, set `GEMINI_API_KEY` and `PORTFOLIO_CHAT_ALLOWED_ORIGIN` on that host, and set `VITE_PORTFOLIO_CHAT_URL` to the function’s URL when building the site. For the allowed origin, use the scheme and host of the portfolio without the `/Portfolio/` path.
