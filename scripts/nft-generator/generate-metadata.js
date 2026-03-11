const fs = require("fs");
const path = require("path");

// 🔗 YOUR PINATA IMAGE FOLDER CID
const IMAGE_CID = "bafybeib4pphl3vik4vuudecj7fvevpf4y5qm6tf6lxkhdkc3qvrwzawc7q";

// 📦 Total NFTs (you said 65 now)
const TOTAL_NFTS = 66;

// 📁 Output metadata folder
const outputDir = path.join(__dirname, "metadata");

// Create folder if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

for (let i = 1; i <= TOTAL_NFTS; i++) {
  const metadata = {
    name: `SocialEdger Membership #${i}`,
    description:
      "Official SocialEdger NFT Membership granting access to Primary/Secondary Vault, Proof of Reputation system, and ecosystem utilities.",
    image: `ipfs://${IMAGE_CID}/image${i}.jpg`,
    attributes: [
      {
        trait_type: "Collection",
        value: "SocialEdger Genesis Membership",
      },
      {
        trait_type: "Membership Type",
        value: "NFT-Based Access",
      },
      {
        trait_type: "Shared Membership",
        value: "Enabled",
      },
      {
        trait_type: "Utility",
        value: "Vault + Reputation + Presale Access",
      },
    ],
  };

  const filePath = path.join(outputDir, `${i}.json`);
  fs.writeFileSync(filePath, JSON.stringify(metadata, null, 2));
}

console.log(`✅ ${TOTAL_NFTS} metadata files generated successfully!`);