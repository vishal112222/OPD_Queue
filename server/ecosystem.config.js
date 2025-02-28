module.exports = {
  apps : [{
    name: "client",
    script:'dist/index.js',
    cwd: '/home/ubuntu/client/',
    watch: true,
    exec_mode: "cluster",
    instances: 4,
    env: {
      NODE_ENV: "development",
      PORT: 3000
    }
  },
  {
    name: 'server',
    instances: 4,
    exec_mode: "cluster",
    cwd: "/home/ubuntu/server",
    script: "node_modules/next/dist/bin/next",
    args: 'start',
    env: {
      NODE_ENV: "development",
      PORT: 3001
    }
  },

  ],
};

;
