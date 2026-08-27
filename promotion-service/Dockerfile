FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY tsconfig*.json ./
COPY shared ./shared
COPY promotion-service ./promotion-service
RUN npm ci
RUN npx nest build promotion-service

FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist/promotion-service ./dist/promotion-service
CMD ["node", "dist/promotion-service/src/main.js"]
