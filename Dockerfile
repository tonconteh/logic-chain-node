# Dockerfile

# --- 1. Этап зависимостей (deps) ---
# На этом этапе мы устанавливаем только зависимости.
# Это нужно для кеширования Docker. Если package.json не изменился,
# Docker не будет переустанавливать зависимости каждый раз.
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm install

# --- 2. Этап сборки (builder) ---
# Здесь мы собираем наше Next.js приложение для продакшена.
FROM node:20-alpine AS builder
WORKDIR /app
# Копируем node_modules с предыдущего этапа
COPY --from=deps /app/node_modules ./node_modules
# Копируем остальные файлы проекта
COPY . .
RUN npm run build

# --- 3. Финальный этап (runner) ---
# Это финальный, легковесный образ, который будет запускаться на продакшене.
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# Создаем пользователя 'node' для безопасности (чтобы не запускать от root)
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Копируем собранные файлы с этапа 'builder'
# Используем '|| true', чтобы команда не завершалась с ошибкой, если папки public нет
COPY --from=builder /app/public ./public || true
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# Меняем владельца всех файлов
USER nextjs

EXPOSE 3000
ENV PORT 3000

# Команда для запуска приложения
CMD ["npm", "start"]
