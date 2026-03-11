import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const SocialEdgerModule = buildModule("SocialEdgerModule", (m) => {

  const deployer = m.getAccount(0);

  // Deploy Membership NFT
  const membershipNFT = m.contract("MembershipNFT", [
    "ipfs://bafybeifsjfe56xxwvyfcgq2h6bnnd4uhuobppn2ubzamnvjkfskvxrnyga/",
    deployer,
  ]);

  // Deploy Token
  const presaleToken = m.contract("PresaleToken", []);

  // Deploy Presale
  const presale = m.contract("Presale", [presaleToken]);

  // Automatically fund presale with tokens
  m.call(presaleToken, "fundPresale", [
    presale,
    1_000_000n * 10n ** 18n // 1 million SET tokens
  ]);

  return {
    membershipNFT,
    presaleToken,
    presale,
  };

});

export default SocialEdgerModule;