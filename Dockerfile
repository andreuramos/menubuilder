# Build the frontend bundle
FROM node:22-alpine AS front
WORKDIR /front
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# API, serving the frontend bundle as static files
FROM node:14-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

COPY --from=front /front/dist ./frontend/dist

EXPOSE 3000

CMD ["npm", "start"]
