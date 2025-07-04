FROM node:20-alpine AS builder

WORKDIR /app

COPY . .

RUN yarn install

RUN NODE_ENV=production npx nuxi build

FROM node:20-alpine

WORKDIR /app

COPY --from=builder /app/.output /app/.output
COPY --from=builder /app/.env.production /app/.env
COPY --from=builder /app/drizzle.config.ts /app/drizzle.config.ts
COPY --from=builder /app/utils/seed.ts /app/utils/seed.ts
COPY --from=builder /app/server/database/ /app/server/database/

RUN apk add --no-cache neovim

ENV NODE_ENV=production

RUN yarn add dotenv

EXPOSE 3000

CMD [ "node", "-r", "dotenv/config", ".output/server/index.mjs" ]


