#!/bin/bash

set -e

echo "🚀 Starting Deployment..."

pwd

cd /home/ubuntu/server
npm install
npm start

cd /home/ubuntu/client
npm install

cd
mv nginx.conf default
sudo chown -R ubuntu:ubuntu /etc/nginx/sites-enabled/

mv -f default /etc/nginx/sites-enabled/default

sudo chmod +x /home/ubuntu
sudo chmod +x /home/ubuntu/client
sudo chmod +x /home/ubuntu/client/dist

sudo nginx -t
sudo systemctl reload nginx

# # Restart backend and nginx
# ssh user@prod-server << 'EOF'
#   cd /var/www/myapp/server
#   pm2 restart pm2.config.js
#   sudo systemctl restart nginx
# EOF

echo "✅ Deployment Completed!"
