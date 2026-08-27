FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY tsconfig*.json ./
COPY shared ./shared
COPY order-service ./order-service
RUN npm ci
RUN npx nest build order-service

FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist/order-service ./dist/order-service
CMD ["node", "dist/order-service/src/main.js"]
