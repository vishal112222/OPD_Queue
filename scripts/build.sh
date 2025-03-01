#!/bin/bash

set -e

echo "🚀🚀🚀 Starting Build Process..."

echo "🔨🔨🔨🔨Building Client🔨🔨🔨🔨 "
cd client
pwd
# rm -rf build
npm ci
npm run build
ls
cd ..
echo "Client Build Successfully😉😉😉 "

echo "🔨🔨🔨🔨Building Server🔨🔨🔨🔨"
cd server
pwd
# rm -rf dist
npm ci
npm run build
ls
cd ..  
echo "Server Build Successfully😉😉😉 "

echo "✅✅🐳🐳😏😏Build Completed Successfully!"
