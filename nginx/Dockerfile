FROM node:18-alpine AS builder

ARG GAMEHUB_REPO=https://github.com/HoangTran0410/gamehub24.git

RUN apk add --no-cache git

WORKDIR /build
RUN git clone --depth 1 ${GAMEHUB_REPO} gamehub24

WORKDIR /build/gamehub24/client
RUN npm install
ENV VITE_SOCKET_URL=/
RUN npm run build

FROM nginx:alpine

COPY --from=builder /build/gamehub24/client/dist /usr/share/nginx/gamehub
COPY nginx.conf /etc/nginx/nginx.conf
COPY conf.d/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
