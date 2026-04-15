# ─── Stage 1: Build ───────────────────────────────────────────────────────────

FROM node:20-alpine AS builder
 
WORKDIR /app
 
# Copy package files and install dependencies

COPY package*.json ./

RUN npm ci
 
# Copy source code (the src/ folder lives alongside package.json at the root)

COPY . .
 
# Build the production bundle

RUN npm run build
 
# ─── Stage 2: Serve ───────────────────────────────────────────────────────────

FROM nginx:1.25-alpine
 
# Remove default nginx static assets

RUN rm -rf /usr/share/nginx/html/*
 
# Copy built assets from builder stage

COPY --from=builder /app/dist /usr/share/nginx/html
 
# Custom nginx config to support React Router (client-side routing)

RUN printf 'server {\n\

    listen 80;\n\

    server_name _;\n\

    root /usr/share/nginx/html;\n\

    index index.html;\n\

\n\

    # Serve static assets with long cache\n\

    location /assets/ {\n\

        expires 1y;\n\

        add_header Cache-Control "public, immutable";\n\

    }\n\

\n\

    # All routes fall back to index.html (React Router)\n\

    location / {\n\

        try_files $uri $uri/ /index.html;\n\

    }\n\

}\n' > /etc/nginx/conf.d/default.conf
 
EXPOSE 80
 
CMD ["nginx", "-g", "daemon off;"]
 