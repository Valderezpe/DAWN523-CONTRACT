require("@nomicfoundation/hardhat-toolbox");
/*********************************************************
 * Minimal Hardhat config for local testing
 *********************************************************/
module.exports = {
  solidity: "0.8.19",
  paths: {
    sources: "./contracts",
    tests: "./test",
  },
};
