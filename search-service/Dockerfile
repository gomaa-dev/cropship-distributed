FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY tsconfig*.json ./
COPY shared ./shared
COPY search-service ./search-service
RUN npm ci
RUN npx nest build search-service

FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist/search-service ./dist/search-service
CMD ["node", "dist/search-service/src/main.js"]
