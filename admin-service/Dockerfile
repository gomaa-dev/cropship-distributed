FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY tsconfig*.json ./
COPY shared ./shared
COPY admin-service ./admin-service
RUN npm ci
RUN npx nest build admin-service

FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist/admin-service ./dist/admin-service
CMD ["node", "dist/admin-service/src/main.js"]
