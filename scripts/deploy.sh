#!/bin/bash

set -e

echo "🚀🚀🚀 Starting Deployment..."

echo "😶‍🌫️😶‍🌫️ Removing Existing Files😶‍🌫️😶‍🌫️"
cd /home/ubuntu
rm -rf *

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

echo "Starting PM2 🚅🚅🚅"
cd /home/ubuntu/server
pm2 restart ecosystem.config.js
pm2 save


echo "✅ Deployment Completed!"
