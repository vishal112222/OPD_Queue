#!/bin/bash

set -e

echo "🚀 Starting Deployment..."

pwd 


sudo scp -o StrictHostKeyChecking=no nginx.conf ubuntu@13.126.133.4:/etc/nginx/sites-enabled/default

# mkdir 
# scp -o StrictHostKeyChecking=no  ubuntu@13.126.133.4:nginx.conf
# scp -o StrictHostKeyChecking=no nginx.conf ubuntu@13.126.133.4:nginx.conf

# Sync frontend build to production
# rsync -avz --delete \
#   client/build \
#   user@prod-server:/var/www/pi-audit/client

# Sync backend `dist/` & package files
# rsync -avz --delete \
#   server/dist \
#   server/package.json \
#   server/node_modules \
#   user@prod-server:/var/www/pi-audit/server

# # Restart backend and nginx
# ssh user@prod-server << 'EOF'
#   cd /var/www/myapp/server
#   pm2 restart pm2.config.js
#   sudo systemctl restart nginx
# EOF

echo "✅ Deployment Completed!"
