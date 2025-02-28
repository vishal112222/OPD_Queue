#!/bin/bash

set -e

echo "🚀 Starting Build Process..."

# Build React frontend
# echo "Building CLient"
# cd client
# # rm -rf build
# npm install
# npm run build
# cd ..

# Build NestJS backend
pwd
cd server
pwd
# rm -rf dist
npm install
npm run build
ls
cd ..  
pwd

echo "✅ Build Completed Successfully!"
