async function main() {
  // eslint-disable-next-line no-undef
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with", deployer.address);

  // eslint-disable-next-line no-undef
  const InvestmentManager = await ethers.getContractFactory("InvestmentManager");
  const manager = await InvestmentManager.deploy();
  await manager.deployed();

  console.log("InvestmentManager deployed to:", manager.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
