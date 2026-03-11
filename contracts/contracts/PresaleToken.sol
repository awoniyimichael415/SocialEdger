// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract PresaleToken is ERC20, Ownable {

    constructor() ERC20("SocialEdger Token", "SET") Ownable(msg.sender) {
        _mint(msg.sender, 1_000_000_000 * 10 ** decimals());
    }

    function fundPresale(address presale, uint256 amount) external onlyOwner {
        _transfer(msg.sender, presale, amount);
    }
}