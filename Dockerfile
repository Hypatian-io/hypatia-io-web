# Stage 1: Build the React application
FROM node:22-alpine AS build

# Remediate eMudhra (emSign) & Sectigo AAA CA compromise in build container
RUN apk update && apk add --no-cache ca-certificates && \
    rm -f /usr/share/ca-certificates/mozilla/*emSign* \
          /usr/share/ca-certificates/mozilla/*Comodo_AAA* \
          /etc/ssl/certs/*emSign* \
          /etc/ssl/certs/*Comodo_AAA* && \
    update-ca-certificates --fresh 2>/dev/null || update-ca-certificates

ENV NODE_OPTIONS="--use-openssl-ca"
ENV SSL_CERT_FILE="/etc/ssl/certs/ca-certificates.crt"

WORKDIR /app

# Copy package files and install dependencies
COPY package.json package-lock.json ./
RUN npm install

# Copy all source files and build the app
COPY . .
RUN npm run build

# Stage 2: Serve the application using Nginx
FROM nginx:alpine

# Remediate eMudhra (emSign) & Sectigo AAA CA compromise in runtime container
RUN apk update && apk upgrade --no-cache ca-certificates openssl libcrypto3 libssl3 && \
    rm -f /usr/share/ca-certificates/mozilla/*emSign* \
          /usr/share/ca-certificates/mozilla/*Comodo_AAA* \
          /etc/ssl/certs/*emSign* \
          /etc/ssl/certs/*Comodo_AAA* && \
    update-ca-certificates --fresh 2>/dev/null || update-ca-certificates

# Set the working directory to Nginx's static files location
WORKDIR /usr/share/nginx/html

# Remove the default Nginx configuration
RUN rm -rf ./*

# Copy the React app build files from the build stage
COPY --from=build /app/dist/ .

# Copy the custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
