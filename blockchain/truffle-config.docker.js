// truffle-config.docker.js
// يُستخدم داخل Docker Compose فقط
// ضعه بجانب truffle-config.js في مجلد blockchain/

module.exports = {
  networks: {
    // شبكة Docker Compose – يستخدمها المايغريتور
    docker: {
      host: "ganache",   // اسم الـ service في docker-compose
      port: 8545,
      network_id: 1337
    },
    // شبكة محلية للتطوير بدون Docker
    development: {
      host: "127.0.0.1",
      port: 8545,
      network_id: "*"
    }
  },

  mocha: {
    timeout: 100000
  },

  compilers: {
    solc: {
      version: "0.8.19",
      settings: {
        optimizer: {
          enabled: true,
          runs: 200
        },
        viaIR: true
      }
    }
  }
};