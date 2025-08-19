# Этап 1: Установка зависимостей
FROM node:20-alpine AS deps
WORKDIR /app

# Копируем package.json и package-lock.json (если есть)
COPY package.json ./
RUN npm install

# Этап 2: Сборка приложения
FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Собираем приложение
RUN npm run build

# Этап 3: Запуск в production
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# Копируем собранные файлы
COPY --from=builder /app/public ./public
COPY --from=builder --chown=node:node /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

USER node

EXPOSE 3000

ENV PORT 3000

CMD ["npm", "start", "--", "-p", "3000"]
