// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/token/common/ERC2981.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

contract MembershipNFT is ERC721URIStorage, ERC2981, Ownable {
    using Strings for uint256;

    uint256 public constant MAX_SUPPLY = 20000;
    uint256 public mintPrice = 1.3 ether;

    string public baseMetadataURI;

    mapping(uint256 => bool) public minted;

    // ================= MULTI-MEMBER SYSTEM =================

    // tokenId => list of shared members
    mapping(uint256 => address[]) public sharedMembers;

    // wallet => tokenId it belongs to
    mapping(address => uint256) public memberOfToken;

    constructor(
        string memory _baseURI,
        address royaltyReceiver
    ) ERC721("SocialEdger Membership", "SEM") Ownable(msg.sender) {
        baseMetadataURI = _baseURI;
        _setDefaultRoyalty(royaltyReceiver, 1000); // 10%
    }

    // ================= SELECTABLE PUBLIC MINT =================

    function publicMint(uint256 tokenId) external payable {
        require(tokenId < MAX_SUPPLY, "Invalid tokenId");
        require(!minted[tokenId], "Already minted");
        require(msg.value >= mintPrice, "Insufficient ETH");

        minted[tokenId] = true;

        _safeMint(msg.sender, tokenId);

        string memory fullURI = string(
            abi.encodePacked(baseMetadataURI, (tokenId + 1).toString(), ".json")
        );

        _setTokenURI(tokenId, fullURI);
    }

    // ================= ADMIN MINT =================

    function ownerMint(address to, uint256 tokenId) external onlyOwner {
        require(tokenId < MAX_SUPPLY, "Invalid tokenId");
        require(!minted[tokenId], "Already minted");

        minted[tokenId] = true;

        _safeMint(to, tokenId);

        string memory fullURI = string(
            abi.encodePacked(baseMetadataURI, (tokenId + 1).toString(), ".json")
        );

        _setTokenURI(tokenId, fullURI);
    }

    // ================= SETTINGS =================

    function setMintPrice(uint256 newPrice) external onlyOwner {
        mintPrice = newPrice;
    }

    function setBaseURI(string memory newBaseURI) external onlyOwner {
        baseMetadataURI = newBaseURI;
    }

    function withdraw() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }

    // ================= SHARED MEMBERSHIP =================

    function addSharedMember(uint256 tokenId, address member) external {
        require(ownerOf(tokenId) == msg.sender, "Not owner");
        require(member != address(0), "Invalid address");
        require(memberOfToken[member] == 0, "Already member");

        sharedMembers[tokenId].push(member);
        memberOfToken[member] = tokenId;
    }

    function removeSharedMember(uint256 tokenId, address member) external {
        require(ownerOf(tokenId) == msg.sender, "Not owner");
        require(memberOfToken[member] == tokenId, "Not member");

        address[] storage members = sharedMembers[tokenId];

        for (uint256 i = 0; i < members.length; i++) {
            if (members[i] == member) {
                members[i] = members[members.length - 1];
                members.pop();
                break;
            }
        }

        memberOfToken[member] = 0;
    }

    function getSharedMembers(uint256 tokenId)
        external
        view
        returns (address[] memory)
    {
        return sharedMembers[tokenId];
    }

    // ================= ROLE CHECK =================

    function isPrimary(address user) public view returns (bool) {
        return balanceOf(user) > 0;
    }

    function isSecondary(address user) public view returns (bool) {
        return memberOfToken[user] != 0;
    }

    // ================= INTERFACE SUPPORT =================

    function supportsInterface(bytes4 interfaceId)
        public
        view
        override(ERC721URIStorage, ERC2981)
        returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}