FROM node:20-alpine AS builder

ARG GAMEHUB_REPO=https://github.com/HoangTran0410/gamehub24.git

RUN apk add --no-cache git

WORKDIR /build
RUN git clone --depth 1 ${GAMEHUB_REPO} gamehub24

WORKDIR /build/gamehub24/client
RUN npm install
ENV VITE_SOCKET_URL=/
RUN npm run build

FROM nginx:alpine

COPY --from=builder /build/gamehub24/index.html /usr/share/nginx/gamehub/index.html
COPY --from=builder /build/gamehub24/built /usr/share/nginx/gamehub/built
COPY nginx.conf /etc/nginx/nginx.conf
COPY conf.d/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
