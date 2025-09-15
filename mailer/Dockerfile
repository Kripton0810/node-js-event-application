# Use Ubuntu 22.04
FROM ubuntu:22.04

# Set working directory
WORKDIR /mailer

# Non-interactive
ENV DEBIAN_FRONTEND=noninteractive

# Install dependencies
RUN apt-get update && \
    apt-get install -y curl git build-essential python3 python3-pip && \
    rm -rf /var/lib/apt/lists/*

# Install Node.js 20
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - && \
    apt-get install -y nodejs && \
    node -v && npm -v

# Copy package.json and install dependencies
COPY package*.json ./

#insall
RUN npm install 

# Copy mailer source code
COPY . .

# Worker will run Kafka consumer
CMD ["node", "worker.js"]
