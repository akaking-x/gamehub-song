FROM node:20-alpine AS builder

ARG GAMEHUB_REPO=https://github.com/HoangTran0410/gamehub24.git

RUN apk add --no-cache git

WORKDIR /build
RUN git clone --depth 1 ${GAMEHUB_REPO} gamehub24

WORKDIR /build/gamehub24/server
RUN npm install
RUN npm run build

FROM node:20-alpine

WORKDIR /app

COPY --from=builder /build/gamehub24/server/dist ./dist
COPY --from=builder /build/gamehub24/server/node_modules ./node_modules
COPY --from=builder /build/gamehub24/server/package.json ./

ENV NODE_ENV=production
ENV PORT=3001

EXPOSE 3001

CMD ["node", "dist/server.js"]
