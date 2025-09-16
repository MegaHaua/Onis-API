# Etapa de construção
FROM node:lts-alpine3.21 AS builder

WORKDIR /app
COPY ./package*.json ./
RUN npm install

COPY . .

RUN npm run build

# Etapa final
FROM node:lts-alpine3.21

# Definindo variáveis de ambiente
ENV PORT=3000

WORKDIR /app

# Copiando apenas os arquivos necessários
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/dist ./
RUN npm install --omit=dev --ignore-scripts

EXPOSE $PORT

CMD ["node", "/app/src/http/server.js"]
