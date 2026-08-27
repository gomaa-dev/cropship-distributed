FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY tsconfig*.json ./
COPY shared ./shared
COPY user-service ./user-service
RUN npm ci
RUN npx nest build user-service

FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist/user-service ./dist/user-service
CMD ["node", "dist/user-service/src/main.js"]
