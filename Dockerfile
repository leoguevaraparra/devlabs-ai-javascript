# ============================================================
# Stage 1: DEPS — Install dependencies only (maximizes cache)
# ============================================================
FROM node:22-alpine AS deps

WORKDIR /app

# Copy only package manifests first for optimal layer caching
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci --ignore-scripts


# ============================================================
# Stage 2: BUILDER — Build the production bundle
# ============================================================
FROM node:22-alpine AS builder

WORKDIR /app

# Copy node_modules from deps stage
COPY --from=deps /app/node_modules ./node_modules

# Copy source code
COPY package.json tsconfig.json vite.config.ts index.html ./
COPY index.tsx ./
COPY App.tsx ./
COPY types.ts constants.ts ./
COPY components/ ./components/
COPY hooks/ ./hooks/
COPY services/ ./services/
COPY public/ ./public/

# Build-time variables
ARG VITE_GEMINI_API_KEY=""
ARG VITE_API_URL=""

ENV VITE_GEMINI_API_KEY=${VITE_GEMINI_API_KEY}
ENV VITE_API_URL=${VITE_API_URL}

# Build project
RUN npm run build


# ============================================================
# Stage 3: RUNNER — Serve static files with Nginx
# ============================================================
FROM nginx:1.27-alpine AS runner

LABEL maintainer="riwi"
LABEL description="DevLabs M1-S1 - Moodle Integration Frontend"
LABEL version="1.0.0"
LABEL domain="devlabs-m1-s1.riwi.io"

# Remove default nginx config
RUN rm -rf /usr/share/nginx/html/* /etc/nginx/conf.d/default.conf

# Custom Nginx config
COPY <<'EOF' /etc/nginx/conf.d/default.conf
server {

    listen 8080;
    listen [::]:8080;

    server_name devlabs-m1-s1.riwi.io;

    root /usr/share/nginx/html;
    index index.html;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Gzip
    gzip on;
    gzip_vary on;
    gzip_proxied any;
    gzip_comp_level 6;
    gzip_min_length 256;
    gzip_types
        text/plain
        text/css
        text/javascript
        application/javascript
        application/json
        application/xml
        image/svg+xml;

    # Static files cache
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        access_log off;
    }

    # SPA fallback
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Health endpoint
    location /healthz {
        access_log off;
        return 200 'ok';
        add_header Content-Type text/plain;
    }
}
EOF

# Copy built files
COPY --from=builder /app/dist /usr/share/nginx/html

# Create non-root user
RUN addgroup -g 1001 -S appgroup && \
    adduser -u 1001 -S appuser -G appgroup && \
    chown -R appuser:appgroup /var/cache/nginx /var/log/nginx /var/run && \
    touch /var/run/nginx.pid && \
    chown appuser:appgroup /var/run/nginx.pid

USER appuser

# Expose internal port
EXPOSE 8080

ENV NODE_ENV=production

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD wget -qO- http://localhost:8080/healthz || exit 1

# Start nginx
CMD ["nginx", "-g", "daemon off;"]