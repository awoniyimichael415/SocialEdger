import hre from "hardhat";

async function main() {
  const { viem } = hre;

  // Get local wallet (from hardhat node)
  const [walletClient] = await viem.getWalletClients();
  const publicClient = await viem.getPublicClient();

  console.log("Deploying with account:", walletClient.account.address);

  // 1. Deploy MembershipNFT
  const membership = await viem.deployContract("MembershipNFT");
  console.log("MembershipNFT deployed at:", membership.address);

  // 2. Deploy PresaleToken
  const token = await viem.deployContract("PresaleToken");
  console.log("PresaleToken deployed at:", token.address);

  // 3. Deploy Presale (needs token address)
  const presale = await viem.deployContract("Presale", [
    token.address,
  ]);
  console.log("Presale deployed at:", presale.address);

  console.log("\n=== DEPLOYMENT COMPLETE ===");
  console.log("MembershipNFT:", membership.address);
  console.log("PresaleToken:", token.address);
  console.log("Presale:", presale.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
