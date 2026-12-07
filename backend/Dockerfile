# Stage 1: Install dependencies & compile Babel/NestJS source into dist/
FROM node:22-alpine AS builder
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY babel.config.json ./
COPY src ./src
RUN npm run build

# Stage 2: Minimal production runtime image (excludes devDependencies & raw src/)
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3001
ENV API_PREFIX=api
ENV FRONTEND_ORIGIN=http://localhost:3000

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=builder --chown=node:node /app/dist ./dist

USER node
EXPOSE 3001

CMD ["node", "dist/main.js"]
