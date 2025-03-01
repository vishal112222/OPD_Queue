#!/bin/bash

set -e

echo "🚀🚀🚀 Starting Deployment..."

echo "😶‍🌫️😶‍🌫️ Installing node-module in Server 😶‍🌫️😶‍🌫️"
cd /home/ubuntu/server
npm install

echo "😶‍🌫️😶‍🌫️ Installing node-module in CLient 😶‍🌫️😶‍🌫️"
cd /home/ubuntu/client
npm install

echo "🫸🫸Moving Nginx file🫷🫷"
cd
mv nginx.conf default
sudo chown -R ubuntu:ubuntu /etc/nginx/sites-enabled/
mv -f default /etc/nginx/sites-enabled/default

echo " 🛠️🛠️Changing Client Permission for execution🛠️🛠️"
sudo chmod +x /home/ubuntu
sudo chmod +x /home/ubuntu/client
sudo chmod +x /home/ubuntu/client/dist

echo "🔃🔃Restarting Nginx🔃🔃"
sudo nginx -t
sudo systemctl reload nginx

# # Restart backend and nginx
# ssh user@prod-server << 'EOF'
#   cd /var/www/myapp/server
#   pm2 restart pm2.config.js
#   sudo systemctl restart nginx
# EOF

echo "✅ Deployment Completed!"
