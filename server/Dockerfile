# Server (NestJS)
FROM node:18-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

# Development stage
FROM base AS dev
ENV NODE_ENV=development
EXPOSE 3001
CMD ["npm", "run", "start:dev"]

# Production build
FROM base AS build
RUN npm run build

FROM node:18-alpine AS prod
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
EXPOSE 3001
CMD ["npm", "run", "start:prod"] 