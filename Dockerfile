# Etapa de construção
FROM node:lts-alpine3.21 AS builder

WORKDIR /app

# Instalar dependências básicas de SSH
RUN apk add --no-cache openssh git

# Configurar a chave SSH (copiando da build args ou variáveis de ambiente)
# Você vai passar a chave como build-arg ou via ENV
ARG AUTH_DEPLOY_KEY
RUN mkdir -p /root/.ssh && \
    echo "$AUTH_DEPLOY_KEY" > /root/.ssh/id_ed25519 && \
    chmod 600 /root/.ssh/id_ed25519 && \
    ssh-keyscan bitbucket.org >> /root/.ssh/known_hosts

COPY ./package*.json ./

# Instala dependências incluindo a lib via SSH
RUN npm install

COPY . .

RUN npm run build

# Etapa final
FROM node:lts-alpine3.21

ENV PORT=3000

WORKDIR /app

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/dist ./

# Instalar apenas prod
RUN npm install --omit=dev --ignore-scripts

EXPOSE $PORT

CMD ["node", "/app/src/http/server.js"]