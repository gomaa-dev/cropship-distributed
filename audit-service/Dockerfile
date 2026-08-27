FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY tsconfig*.json ./
COPY shared ./shared
COPY audit-service ./audit-service
RUN npm ci
RUN npx nest build audit-service

FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist/audit-service ./dist/audit-service
CMD ["node", "dist/audit-service/src/main.js"]
