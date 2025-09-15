# docker/Dockerfile

# Base image
FROM ubuntu:22.04

# Working directory
WORKDIR /app

# Non-interactive
ENV DEBIAN_FRONTEND=noninteractive

# Install dependencies
RUN apt-get update && \
    apt-get install -y curl git build-essential python3 python3-pip supervisor nginx && \
    rm -rf /var/lib/apt/lists/*

# Install Node.js 20
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && \
    apt-get install -y nodejs && \
    node -v && npm -v

# Copy package.json first for caching
COPY app/package*.json ./

# Install app dependencies
RUN npm install

# Copy rest of the app
COPY app/ ./

# Copy Supervisor config
COPY docker/supervisor/app.conf /etc/supervisor/conf.d/app.conf

# Copy Nginx config
COPY docker/nginx/default.conf /etc/nginx/sites-available/default

# Expose ports
EXPOSE 80 3000

# Start Supervisor (which runs Node + other processes)
CMD ["/usr/bin/supervisord", "-n", "-c", "/etc/supervisor/supervisord.conf"]
