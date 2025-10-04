FROM node:22-alpine
WORKDIR /usr/src/app

RUN npm install -g pnpm

COPY package*.json ./
RUN pnpm install

COPY . .

EXPOSE 3001
CMD ["pnpm", "start:dev"]
