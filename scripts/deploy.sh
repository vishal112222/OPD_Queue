#!/bin/bash

set -e

echo "🚀🚀🚀 Starting Deployment..."



echo "😶‍🌫️😶‍🌫️ Installing node-module in Server 😶‍🌫️😶‍🌫️"
cd /home/ubuntu/server
time npm install --verbose

echo "😶‍🌫️😶‍🌫️ Installing node-module in CLient 😶‍🌫️😶‍🌫️"
cd /home/ubuntu/client
time npm install --verbose

echo "🫸🫸Moving Nginx file🫷🫷"
cd
mv nginx.conf default
sudo chown -R ubuntu:ubuntu /etc/nginx/sites-enabled/
mv -f default /etc/nginx/sites-enabled/default

echo " 🛠️🛠️Changing Client Permission for execution🛠️🛠️"
# sudo chmod +x /home/ubuntu
sudo chmod +x /home/ubuntu/client
sudo chmod +x /home/ubuntu/client/dist

echo "🔃🔃Restarting Nginx🔃🔃"
sudo nginx -t
sudo systemctl reload nginx

echo "Starting PM2 🚅🚅🚅"
cd /home/ubuntu/server
chmod +x pm2.config.js
pm2 restart pm2.config.js
pm2 save


echo "✅ Deployment Completed!"
