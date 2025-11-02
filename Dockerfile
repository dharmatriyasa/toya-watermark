FROM node:20-alpine AS development-dependencies-env
RUN npm install -g pnpm
RUN addgroup -g 1001 -S nodejs && adduser -S appuser -u 1001 -G nodejs
COPY package.json pnpm-lock.yaml /app/
WORKDIR /app
RUN pnpm install --frozen-lockfile
COPY . /app/
RUN chown -R appuser:nodejs /app

FROM node:20-alpine AS production-dependencies-env
RUN npm install -g pnpm
RUN addgroup -g 1001 -S nodejs && adduser -S appuser -u 1001 -G nodejs
COPY package.json pnpm-lock.yaml /app/
WORKDIR /app
RUN pnpm install --frozen-lockfile --prod
RUN chown -R appuser:nodejs /app

FROM node:20-alpine AS build-env
RUN npm install -g pnpm
COPY package.json pnpm-lock.yaml /app/
COPY . /app/
COPY --from=development-dependencies-env /app/node_modules /app/node_modules
WORKDIR /app
RUN pnpm run build

FROM node:20-alpine
RUN npm install -g pnpm
RUN addgroup -g 1001 -S nodejs && adduser -S appuser -u 1001 -G nodejs
COPY package.json pnpm-lock.yaml /app/
COPY --from=production-dependencies-env /app/node_modules /app/node_modules
COPY --from=build-env /app/build /app/build
WORKDIR /app
RUN chown -R appuser:nodejs /app
USER appuser
EXPOSE 3000
ENV NODE_ENV=production
CMD ["pnpm", "run", "start"]