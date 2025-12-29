/* eslint-disable jest/valid-expect */
const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("InvestmentManager contract - core scenarios", function () {
  let InvestmentManager;
  let manager;
  let owner;
  let addr1;
  let addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    InvestmentManager = await ethers.getContractFactory("InvestmentManager");
    manager = await InvestmentManager.deploy();
    await manager.deployed();
  });

  it("Testar a inicialização das variáveis de estado", async function () {
    expect(await manager.owner()).to.equal(owner.address);
    expect(await manager.totalInvested()).to.equal(0);
    const createdAt = await manager.createdAt();
    expect(createdAt).to.be.a('object');
    expect(createdAt.toNumber()).to.be.greaterThan(0);
  });

  it("Testar o retorno valor investido", async function () {
    // addr1 investe
    const clientId = 1;
    const name = "Alice";
    const value = 1000;
    const startDate = Math.floor(Date.now() / 1000);
    const walletType = "MetaMask";
    const projectId = 10;

    await manager.connect(addr1).invest(clientId, name, value, startDate, walletType, projectId);

    const total = await manager.getTotalInvested();
    expect(total).to.equal(value);

    const investedValue = await manager.getInvestmentValue(clientId);
    expect(investedValue).to.equal(value);

    const client = await manager.getClient(clientId);
    expect(client.id).to.equal(clientId);
    expect(client.name).to.equal(name);
    expect(client.value).to.equal(value);
    expect(client.startDate).to.equal(startDate);
    expect(client.walletType).to.equal(walletType);
    expect(client.wallet).to.equal(addr1.address);
    expect(client.projectId).to.equal(projectId);
  });

  it("Testar o retorno do valor duplicado", async function () {
    const clientId = 2;
    const name = "Bob";
    const value = 500;
    const startDate = Math.floor(Date.now() / 1000);
    const walletType = "WalletConnect";
    const projectId = 20;

    // primeira aplicação deve passar
    await manager.connect(addr2).invest(clientId, name, value, startDate, walletType, projectId);

   
    await expect(
      manager.connect(addr2).invest(clientId + 1, name, value, startDate, walletType, projectId)
    ).to.be.revertedWith("Already invested in this project");
  });
});
