# Utiliser une image Node.js officielle comme base (version 20+ requise par Vite)
FROM node:20-alpine AS base

# Installer les dépendances nécessaires pour les builds natifs
RUN apk add --no-cache libc6-compat

WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Stage de développement
FROM base AS dev
RUN npm ci
COPY . .
EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

# Stage de build pour la production
FROM base AS build
RUN npm ci
COPY . .
RUN npm run build

# Stage de production avec nginx
FROM nginx:alpine AS production
COPY --from=build /app/dist /usr/share/nginx/html

# Copier la configuration nginx personnalisée
COPY nginx.conf /etc/nginx/nginx.conf

# Exposer le port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
