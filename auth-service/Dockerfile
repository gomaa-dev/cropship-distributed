FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY tsconfig*.json ./
COPY shared ./shared
COPY auth-service ./auth-service
RUN npm ci
RUN npx nest build auth-service

FROM node:20-alpine AS runner
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist/auth-service ./dist/auth-service
CMD ["node", "dist/auth-service/src/main.js"]
