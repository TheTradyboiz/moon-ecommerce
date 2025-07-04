#!/bin/bash

CONTAINER_NAME="moon-ecommerce-nuxt-1"
PORT=4983

echo "Preparing Drizzle Studio..."
docker exec $CONTAINER_NAME sh -c "yarn add -D drizzle-kit"

echo "Initializing Drizzle Studio..."
docker exec -it $CONTAINER_NAME sh -c "npx drizzle-kit studio --port $PORT --host=0.0.0.0"