#!/bin/bash

set -e

echo "🚀 Starting Deployment..."

pwd 

cd /home/ubuntu/server
npm install 
# npm start

cd /home/ubuntu/client
npm install 

cd
mv -f nginx.conf /etc/nginx/sites-enabled/default

# # Restart backend and nginx
# ssh user@prod-server << 'EOF'
#   cd /var/www/myapp/server
#   pm2 restart pm2.config.js
#   sudo systemctl restart nginx
# EOF

echo "✅ Deployment Completed!"
