# ─────────────────────────────────────────
#  Stage 1 : Build the React/Vite frontend
# ─────────────────────────────────────────
FROM node:20-alpine AS builder

# Enable pnpm via corepack
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# Copy dependency manifests first (better layer caching)
COPY package.json pnpm-lock.yaml* ./
COPY patches/ ./patches/

RUN pnpm install --frozen-lockfile

# Copy the rest of the source code
COPY . .

# Build the production bundle
RUN pnpm build

# ─────────────────────────────────────────
#  Stage 2 : Serve with a lightweight server
# ─────────────────────────────────────────
FROM node:20-alpine AS runner

RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# Install only the preview/serve dependency
RUN npm install -g vite

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/vite.config.* ./

EXPOSE 5173

CMD ["vite", "preview", "--host", "0.0.0.0", "--port", "5173"]