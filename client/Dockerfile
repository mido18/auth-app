# Client (React) - Development
FROM node:18-alpine

WORKDIR /app

ENV CI=true
ENV HOST=0.0.0.0

COPY package*.json ./
RUN npm ci

COPY . .

EXPOSE 3000
CMD ["npm", "start"] 