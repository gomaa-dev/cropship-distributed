FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY tsconfig*.json ./
COPY shared ./shared
COPY payment-service ./payment-service
RUN npm ci
RUN npx nest build payment-service

FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist/payment-service ./dist/payment-service
CMD ["node", "dist/payment-service/src/main.js"]
