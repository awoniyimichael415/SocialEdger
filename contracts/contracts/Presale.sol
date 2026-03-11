// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./PresaleToken.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract Presale is Ownable {

    PresaleToken public token;
    uint256 public rate = 1000; // 1 ETH = 1000 SET

    constructor(address tokenAddress) Ownable(msg.sender) {
        token = PresaleToken(tokenAddress);
    }

    function buyTokens() public payable {
        require(msg.value > 0, "Send ETH");

        uint256 amount = msg.value * rate;
        token.transfer(msg.sender, amount);
    }

    receive() external payable {
        buyTokens();
    }
}