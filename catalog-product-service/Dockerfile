FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY tsconfig*.json ./
COPY shared ./shared
COPY catalog-product-service ./catalog-product-service
RUN npm ci
RUN npx nest build catalog-product-service

FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist/catalog-product-service ./dist/catalog-product-service
CMD ["node", "dist/catalog-product-service/src/main.js"]
