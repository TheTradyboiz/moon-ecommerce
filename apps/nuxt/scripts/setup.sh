#!/bin/bash

CONTAINER_NAME="moon-ecommerce-nuxt-1"

echo "Installing required dependencies..."
docker exec $CONTAINER_NAME sh -c "yarn add drizzle-orm pg"
docker exec $CONTAINER_NAME sh -c "yarn add -D drizzle-kit"

echo "Executing migrations..."
docker exec $CONTAINER_NAME sh -c "npx drizzle-kit push"

echo "Done"