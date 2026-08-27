FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY tsconfig*.json ./
COPY shared ./shared
COPY logistics-service ./logistics-service
RUN npm ci
RUN npx nest build logistics-service

FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist/logistics-service ./dist/logistics-service
CMD ["node", "dist/logistics-service/src/main.js"]
