#!/bin/bash

set -e

echo "🚀🚀🚀 Starting Deployment..."



echo "😶‍🌫️😶‍🌫️ Installing node-module in Server 😶‍🌫️😶‍🌫️"
cd /home/ubuntu/server
time npm install || exit 1

echo "😶‍🌫️😶‍🌫️ Installing node-module in CLient 😶‍🌫️😶‍🌫️"
cd /home/ubuntu/client
time npm install --verbose || exit 1

echo "🫸🫸Moving Nginx file🫷🫷"
cd
mv nginx.conf default
sudo chown -R ubuntu:ubuntu /etc/nginx/sites-enabled/
mv -f default /etc/nginx/sites-enabled/default

echo " 🛠️🛠️Changing Client Permission for execution🛠️🛠️"
# sudo chmod +x /home/ubunt
sudo chmod +x /home/ubuntu/client
sudo chmod +x /home/ubuntu/client/dist

echo "🔃🔃Restarting Nginx🔃🔃"
sudo nginx -t
sudo systemctl reload nginx

echo "Starting PM2 🚅🚅🚅"
cd /home/ubuntu/server
chmod +x pm2.config.js
pm2 restart pm2.config.js
# pm2 save


echo "✅ Deployment Completed!"







# #!/bin/bash

# set -e

# # Clear error.log and add the current date
# date > /home/ubuntu/error.log

# echo "🚀🚀🚀 Starting Deployment..."

# # Function to install node modules in a screen session
# install_node_modules() {
#   local name=$1
#   local path=$2
#   local logfile="/home/ubuntu/${name}_install.log"

#   echo "😶‍🌫️ Installing node-modules in $name 😶‍🌫️"
#   screen -S "install_${name}" -dm bash -c "
#     cd $path
#     echo '📦 Running npm install for $name...' | tee $logfile
#     time npm install --verbose &>> $logfile
#     if [ \$? -eq 0 ]; then
#       echo '✅ npm install successful for $name' | tee -a $logfile
#     else
#       echo '❌ npm install failed for $name' | tee -a $logfile
#     fi
#   "
# }

# # Install node modules for server and client in parallel screens
# install_node_modules "server" "/home/ubuntu/server"
# install_node_modules "client" "/home/ubuntu/client"

# echo "🧾 npm install running in screens: install_server and install_client"
# echo "   Logs:"
# echo "   - Server: /home/ubuntu/server_install.log"
# echo "   - Client: /home/ubuntu/client_install.log"

# # Wait until both screen jobs finish
# echo "⏳ Waiting for npm installs to finish..."
# while screen -list | grep -q "install_server\|install_client"; do
#   sleep 2
# done

# echo "✅ npm installations completed for both server and client!"

# echo "🫸 🫸 Moving Nginx file🫷 🫷"
# cd
# mv nginx.conf default
# sudo chown -R ubuntu:ubuntu /etc/nginx/sites-enabled/
# mv -f default /etc/nginx/sites-enabled/default

# echo "🛠️ Changing Client Permission for execution"
# sudo chmod +x /home/ubuntu/client
# sudo chmod +x /home/ubuntu/client/dist

# echo "🔃 Restarting Nginx"
# sudo nginx -t
# sudo systemctl reload nginx

# echo "🚅 Starting PM2"
# cd /home/ubuntu/server
# chmod +x pm2.config.js
# pm2 restart pm2.config.js
# # pm2 save

# echo "✅ Deployment Completed!"
