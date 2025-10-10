# Use a Node.js base image to build the React app
FROM node:18 AS build

WORKDIR /app/client

RUN npm config set strict-ssl false
ENV NODE_TLS_REJECT_UNAUTHORIZED=0

# Install CA certificates
RUN apt-get update && apt-get install -y ca-certificates

COPY package*.json ./

RUN npm install --legacy-peer-deps

COPY . .

RUN npm run build

FROM nginx:alpine
EXPOSE 80
COPY ./nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/client/dist usr/share/nginx/html

CMD ["nginx", "-g", "daemon off;"]