FROM node:20.11-alpine3.18 AS builder

WORKDIR /app
COPY ./package* .
RUN npm install

COPY . .

RUN npm run build

FROM node:20.11-alpine3.18

ENV PORT=3000

WORKDIR /app

COPY --from=builder /app/package* ./
COPY --from=builder /app/dist ./
RUN npm install --omit=dev --ignore-scripts

EXPOSE $PORT

CMD ["node", "/app/src/http/server.js"]
