# GameHub Admin System

## Architecture
- 4 Docker services: nginx (port 8899), admin (Express:3000), gamehub-server (Socket.IO:3001), mongodb
- Nginx reverse proxy with auth_request for subdomain access control
- Admin panel at admin-gamehub.{DOMAIN}
- Game instances at {canchi-subdomain}.{DOMAIN}

## Key Patterns
- Can Chi naming: 10 Can x 12 Chi = 60 combinations, stored as Unicode + Punycode
- auth_request: nginx calls admin API to check if subdomain is active before serving game
- Static assets under /built/ bypass auth for performance
- Single-file SPA for admin UI (public/index.html)

## Development
```bash
docker-compose build && docker-compose up -d
docker-compose logs -f
```

## Environment Variables
- JWT_SECRET: Secret for JWT tokens
- DEFAULT_PASSWORD_B64: Base64-encoded default admin password
- DOMAIN: Punycode domain (default: xn--m-phng-6zb4190dsfa.vn)
- GAMEHUB_REPO: GameHub24 git repository URL
