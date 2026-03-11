FROM node:18-alpine

# allow passing API URL at build time
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY . .

# build will pick up VITE_API_URL from the environment
RUN npm run build

# serve the build with a simple server like serve
RUN npm install -g serve
CMD ["serve", "-s", "dist", "-l", "3000"]
