FROM node:22-alpine

WORKDIR /front
RUN chown node:node /front

# install as the runtime user so vite can write its cache into node_modules
USER node

COPY --chown=node:node package*.json ./
RUN npm install

COPY --chown=node:node . .

EXPOSE 5173

CMD ["npm", "run", "dev"]
