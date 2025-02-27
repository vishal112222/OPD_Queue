#!/bin/bash

set -e

echo "🚀 Starting Deployment..."

# Sync frontend build to production
rsync -avz --delete \
  client/build \
  user@prod-server:/var/www/myapp/client

# Sync backend `dist/` & package files
rsync -avz --delete \
  server/dist \
  server/package.json \
  server/node_modules \
  user@prod-server:/var/www/myapp/server

# Restart backend and nginx
ssh user@prod-server << 'EOF'
  cd /var/www/myapp/server
  pm2 restart pm2.config.js
  sudo systemctl restart nginx
EOF

echo "✅ Deployment Completed!"