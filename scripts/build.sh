#!/bin/bash

set -e

echo "🚀 Starting Build Process..."

echo "Build React frontend "
cd client
pwd
# rm -rf build
npm install
npm run build
ls
cd ..


# echo "Build NestJS backend"
# cd server
# pwd
# # rm -rf dist
# npm install
# npm run build
# ls
# cd ..  


echo "✅ Build Completed Successfully!"
