FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY tsconfig*.json ./
COPY shared ./shared
COPY supplier-service ./supplier-service
RUN npm ci
RUN npx nest build supplier-service

FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist/supplier-service ./dist/supplier-service
CMD ["node", "dist/supplier-service/src/main.js"]
