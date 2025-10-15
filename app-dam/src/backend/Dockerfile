FROM node:alpine

RUN npm install -g nodemon

WORKDIR /src/backend

COPY package*.json ./
RUN npm install


COPY index.js ./
COPY dispositivos ./dispositivos


COPY ../../certs ./certs

EXPOSE 8000
CMD ["nodemon", "index.js"]