FROM node:24-bookworm-slim AS builder

WORKDIR /app
COPY package.json ./
COPY backend/package.json ./backend/
COPY frontend/package.json ./frontend/
RUN npm install

COPY backend ./backend
COPY frontend ./frontend
RUN npm run build

FROM node:24-bookworm-slim AS runner
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg && rm -rf /var/lib/apt/lists/*

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=4000
ENV FFMPEG_PATH=ffmpeg
ENV DATA_DIR=/app/backend/data
ENV UPLOADS_DIR=/app/backend/uploads

COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/backend/package.json ./backend/package.json
COPY --from=builder /app/backend/dist ./backend/dist
COPY --from=builder /app/frontend/dist ./frontend/dist

RUN mkdir -p /app/backend/data /app/backend/uploads

EXPOSE 4000
CMD ["node", "backend/dist/server.js"]
