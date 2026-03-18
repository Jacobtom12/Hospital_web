# ══════════════════════════════════════════
# MediCare Hospital — Dockerfile
# Static site served with Nginx (Alpine)
# ══════════════════════════════════════════

# Use lightweight official Nginx image
FROM nginx:alpine

# Remove default Nginx placeholder files
RUN rm -rf /usr/share/nginx/html/*

# Copy all static website files into Nginx web root
COPY index.html        /usr/share/nginx/html/index.html
COPY css/              /usr/share/nginx/html/css/
COPY js/               /usr/share/nginx/html/js/

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose HTTP port
EXPOSE 80

# Start Nginx in foreground (required for Docker)
CMD ["nginx", "-g", "daemon off;"]
