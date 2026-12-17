FROM oven/bun:alpine AS base
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

FROM base AS deps
RUN apk add --no-cache python3 make g++ git
COPY bun.lock package.json ./
COPY source.config.ts tsconfig.json ./
RUN mkdir -p content/docs
RUN bun install --frozen-lockfile

FROM deps AS builder
COPY . .

ARG BASE_URL
ARG NEXT_PUBLIC_BASE_URL
ENV BASE_URL=$BASE_URL
ENV NEXT_PUBLIC_BASE_URL=$NEXT_PUBLIC_BASE_URL

RUN --mount=type=cache,id=hytalemodding-next,target=/app/.next/cache bun run build

FROM base AS runner
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system -G nodejs --uid 1001 nextjs

COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/package.json /app/next.config.mjs /app/source.config.ts /app/tsconfig.json ./
COPY --from=builder /app/public ./public
COPY --from=builder /app/assets ./assets
COPY --from=builder /app/messages ./messages
COPY --from=builder /app/content ./content
COPY --from=builder --chown=nextjs:nodejs /app/.source ./.source
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next

USER nextjs
EXPOSE 8080
ENV NODE_ENV=production
ENV PORT=8080
ENV HOSTNAME="0.0.0.0"
CMD ["bun", "run", "start"]

HEALTHCHECK --interval=5s --timeout=5s --start-period=45s --retries=3 \
  CMD ["bun", "-e", "const r = await fetch('http://127.0.0.1:' + process.env.PORT + '/api/health', { redirect: 'error', signal: AbortSignal.timeout(4000) }); if (r.status !== 200 || await r.text() !== 'OK') process.exit(1)"]
