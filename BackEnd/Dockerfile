FROM node:22.20.0-alpine

USER node

WORKDIR /app

COPY --chown=node:node package*.json ./

RUN npm ci 

COPY --chown=node:node . .

EXPOSE 4000

CMD ["npm", "start"]
