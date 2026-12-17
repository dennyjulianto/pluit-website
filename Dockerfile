# syntax=docker/dockerfile:1.7
# ─── Build stage ───────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci --ignore-scripts

COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ─── Runtime stage ─────────────────────────────────────────────
FROM node:20-alpine AS runtime

RUN apk add --no-cache curl && \
    addgroup -S next && adduser -S next -G next

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3100

WORKDIR /app

# Next.js standalone output — ringan, no node_modules penuh di runtime.
COPY --from=builder --chown=next:next /app/.next/standalone ./
COPY --from=builder --chown=next:next /app/.next/static ./.next/static
COPY --from=builder --chown=next:next /app/public ./public

USER next
EXPOSE 3100

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -fsS http://127.0.0.1:3100/ || exit 1

CMD ["node", "server.js"]
