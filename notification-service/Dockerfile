FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY tsconfig*.json ./
COPY shared ./shared
COPY notification-service ./notification-service
RUN npm ci
RUN npx nest build notification-service

FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist/notification-service ./dist/notification-service
CMD ["node", "dist/notification-service/src/main.js"]
