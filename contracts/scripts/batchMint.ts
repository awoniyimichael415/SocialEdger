import { createPublicClient, createWalletClient, http, parseAbi } from "viem";
import { privateKeyToAccount } from "viem/accounts";

// === CONFIG (UPDATE ONLY THESE IF NEEDED) ===
const RPC_URL = "http://127.0.0.1:8545";

// Your NEW deployed MembershipNFT address
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

// Your MetaMask Hardhat account (Account #0)
const PRIVATE_KEY =
  "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"; 
// (Default Hardhat private key for 0xf39Fd6e...)

// Your metadata CID (you provided this)
const METADATA_CID = "bafybeifsjfe56xxwvyfcgq2h6bnnd4uhuobppn2ubzamnvjkfskvxrnyga";

// Number of NFTs to mint (you said 66)
const TOTAL_NFTS = 66;

// Wallet that will receive the NFTs
const RECEIVER = "0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266";


// Contract ABI (only what we need)
const abi = parseAbi([
  "function mintMembership(address to, string memory uri) external"
]);

async function main() {
  const account = privateKeyToAccount(PRIVATE_KEY);

  const publicClient = createPublicClient({
    transport: http(RPC_URL),
  });

  const walletClient = createWalletClient({
    account,
    transport: http(RPC_URL),
  });

  console.log("🚀 Starting Batch Mint...");
  console.log("Contract:", CONTRACT_ADDRESS);
  console.log("Receiver:", RECEIVER);
  console.log("Total NFTs:", TOTAL_NFTS);

  for (let i = 1; i <= TOTAL_NFTS; i++) {
    try {
      const tokenURI = `ipfs://${METADATA_CID}/${i}.json`;

      console.log(`Minting NFT #${i} → ${tokenURI}`);

      const hash = await walletClient.writeContract({
        address: CONTRACT_ADDRESS as `0x${string}`,
        abi,
        functionName: "mintMembership",
        args: [RECEIVER, tokenURI],
      });

      await publicClient.waitForTransactionReceipt({ hash });

      console.log(`✅ Minted NFT #${i}`);
    } catch (error) {
      console.error(`❌ Failed minting NFT #${i}`, error);
    }
  }

  console.log("🎉 Batch Mint Completed Successfully!");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});