# RACK — Personal Portfolio

A cyberpunk-themed personal portfolio website for **RACK** (Student | Future Developer), built with React, Vite, Tailwind CSS and Lucide icons, with a Supabase backend for the AI assistant and source-code download.

## Features

- **Futuristic loading screen** — boot sequence with progress bar and scanline effect.
- **Animated Matrix digital rain + galaxy background** — canvas-based rain with drifting neon star specks.
- **Glitch headings, neon cursor glow, 3D rotating RACK logo** — pure CSS/canvas, no image assets.
- **Home** — large animated RACK heading, Student | Future Developer subtitle, typing animation, Explore Projects button.
- **About** — introduction, developer journey, interests and goals.
- **Skills** — HTML, CSS, JavaScript, Python, C++, Java, React with animated level bars.
- **Projects** — 6 projects with tech tags; unfinished ones (Darmasetu AI) are clearly marked "Work in Progress".
- **Interactive Terminal** — supports `help`, `about`, `skills`, `projects`, `contact`, `clear` (with command history via arrow keys).
- **AI Assistant (RACK-AI)** — futuristic chat interface with typing animation, chat history (saved locally), loading and error states. It is a rule-based assistant backed by a Supabase edge function and clearly labeled as such — it never pretends to be a live AI model.
- **Contact** — working links to Discord, YouTube and Instagram.
- **Download Source** — one click downloads the complete project source as a ZIP, streamed from an edge function.
- Fully responsive (mobile nav included), respects `prefers-reduced-motion`.

## Tech stack

- React 18 + Vite + TypeScript
- Tailwind CSS + custom CSS (glassmorphism, glitch, neon effects)
- Lucide React icons
- Supabase (Postgres table + two edge functions: `chat`, `download-source`)

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Create a `.env` file in the project root with your Supabase project values (never commit real keys to a public repo):

   ```
   VITE_SUPABASE_URL=https://<your-project-ref>.supabase.co
   VITE_SUPABASE_ANON_KEY=<your-anon-key>
   ```

   The server-side secrets (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`) are already configured as edge function secrets — they are never exposed to the browser.

3. **Database**

   The `chat_messages` table stores assistant conversations. It is created by the migrations in this repo (RLS enabled; anon can insert/read only chat rows). If rebuilding from scratch, apply the migrations with the Supabase MCP tooling or dashboard.

4. **Run locally**

   ```bash
   npm run dev
   ```

5. **Build for production**

   ```bash
   npm run build
   npm run preview
   ```

## Security notes

- No API keys are bundled into the client beyond the public anon key (which is safe to expose — row level security protects the data).
- The chat edge function validates input length, sanitizes stored content, and never forwards user input anywhere else.
- All outbound social links use `rel="noopener noreferrer"`.

## Project structure

```
src/
  components/   # LoadingScreen, MatrixBackground, Navigation, RackLogo, ...
  sections/     # Home, About, Skills, Projects, TerminalSection, Chatbot, Contact
  lib/          # chat client helpers
  data.ts       # projects, skills, socials, nav items
supabase/
  functions/    # chat (RACK-AI), download-source (ZIP of the code)
  migrations/   # SQL schema
```
