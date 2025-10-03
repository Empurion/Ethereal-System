FROM node:lts-alpine
ENV NODE_ENV=production
LABEL org.opencontainers.image.architecture=amd64
LABEL org.opencontainers.image.os=linux
LABEL org.opencontainers.image.version=v1.0.0
LABEL org.opencontainers.image.authors="Empurion"

WORKDIR /app
COPY Packages/Core .
COPY System/Core.js ./System.js
COPY System/Application.js ./Application.js
COPY System/Event.js ./Event.js

RUN npm install --production --silent && mv node_modules ../

WORKDIR /app
RUN chown -R node /app
EXPOSE 42024
CMD ["node", "start.js"]
