const { ethers } = require("hardhat");

async function main() {
  // Deployed contract address (from deploy step)
  const contractAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

  // Get signer (account 0)
  const [deployer, user1] = await ethers.getSigners();

  // Attach to deployed contract
  const CarbonToken = await ethers.getContractFactory("CarbonToken");
  const token = await CarbonToken.attach(contractAddress);

  // Check deployer balance
  let balance = await token.balanceOf(deployer.address);
  console.log("Deployer balance:", ethers.utils.formatEther(balance));

  // Transfer tokens to another account
  const tx = await token.transfer(user1.address, ethers.utils.parseEther("100"));
  await tx.wait();

  console.log(`Transferred 100 tokens to ${user1.address}`);

  // Check balances again
  balance = await token.balanceOf(user1.address);
  console.log("User1 balance:", ethers.utils.formatEther(balance));
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
