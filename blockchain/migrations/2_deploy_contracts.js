const OliveTraceability = artifacts.require("OliveTraceability");

module.exports = function(deployer) {
  deployer.deploy(OliveTraceability);
};
