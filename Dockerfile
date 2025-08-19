# Используем официальный образ Node.js 20 в качестве базового
FROM node:20-slim AS base

# Устанавливаем рабочую директорию
WORKDIR /app

# Раскрываем порт, на котором будет работать приложение
EXPOSE 9002

# --- Стадия зависимостей ---
FROM base AS deps
WORKDIR /app

# Копируем package.json и устанавливаем зависимости
COPY package.json ./
RUN npm install

# --- Стадия сборки ---
FROM base AS builder
WORKDIR /app

# Копируем зависимости из предыдущей стадии
COPY --from=deps /app/node_modules ./node_modules
# Копируем исходный код
COPY . .

# Собираем приложение
RUN npm run build

# --- Стадия запуска ---
FROM base AS runner
WORKDIR /app

# Устанавливаем переменную окружения для production
ENV NODE_ENV=production

# Копируем собранное приложение из стадии сборки
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# Запускаем приложение
CMD ["npm", "start", "--", "-p", "9002"]
