# Universal Dockerfile for Northflank/Cloud Deployment
# Copies entire project to avoid missing folder errors
FROM node:20-alpine

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install --omit=dev

# Copy entire project (safe approach - no missing folders)
COPY . .

# Expose port (Northflank will override with PORT env var)
EXPOSE 8787

# Health check
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s \
    CMD wget -qO- http://localhost:${PORT:-8787}/api/health || exit 1

# Start server
CMD ["node", "apiServer.js"]
