#!/bin/bash

# + This doesn't work

CONTAINER_NAME="moon-ecommerce-nuxt-1"

echo "Installing required dependencies..."
docker exec $CONTAINER_NAME sh -c "yarn add consola"
docker exec $CONTAINER_NAME sh -c "yarn add -D tsx"

echo "Executing seed script..."
docker exec $CONTAINER_NAME sh -c "npx tsx utils/seed.ts > /app/seed-output.log 2>&1"

echo "Done"