// scripts/deploy.js
const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with account:", deployer.address);

  // Deploy CarbonToken with 1,000,000 initial supply
  const CarbonToken = await ethers.getContractFactory("CarbonToken");
  const token = await CarbonToken.deploy("1000000");

  await token.deployed(); // <-- ethers v5 syntax

  console.log("CarbonToken deployed to:", token.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
