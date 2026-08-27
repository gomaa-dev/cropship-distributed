FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY tsconfig*.json ./
COPY shared ./shared
COPY api-gateway ./api-gateway
RUN npm ci
RUN npx nest build api-gateway

FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist/api-gateway ./dist/api-gateway
CMD ["node", "dist/api-gateway/src/main.js"]
