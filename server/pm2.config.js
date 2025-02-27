import { module } from "@nestjs/common";
module.exports = {
    apps: [
      {
        name: "myapp-backend",
        script: "dist/main.js",
        instances: "max", // Uses all available CPU cores
        exec_mode: "cluster",
        env: {
          NODE_ENV: "production",
        },
      },
    ],
  };