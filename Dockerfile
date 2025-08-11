FROM node:18-alpine

WORKDIR /usr/src/app

# Instalar pnpm
RUN npm install -g pnpm

# Copiar archivos de dependencias
COPY package*.json ./
COPY pnpm-lock.yaml ./

# Instalar dependencias
RUN pnpm install

# Copiar el resto de los archivos
COPY . .

EXPOSE 3000

USER node

CMD ["pnpm", "start"]