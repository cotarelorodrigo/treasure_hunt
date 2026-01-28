// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {TreasureHunt} from "../src/TreasureHunt.sol";

contract DeployTreasureHunt is Script {
    function setUp() public {}

    function run() public {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        address treasury = vm.envAddress("TREASURY_ADDRESS");
        uint256 baseCost = vm.envOr("BASE_COST", uint256(0.001 ether));

        vm.startBroadcast(deployerPrivateKey);

        TreasureHunt treasureHunt = new TreasureHunt(treasury, baseCost);

        console.log("TreasureHunt deployed to:", address(treasureHunt));
        console.log("Treasury:", treasury);
        console.log("Base cost:", baseCost);

        vm.stopBroadcast();
    }
}

contract StartRound is Script {
    function run() public {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        address treasureHuntAddress = vm.envAddress("TREASURE_HUNT_ADDRESS");
        
        // Generate random treasure location (in production, use VRF)
        int256 treasureLat = int256(vm.envOr("TREASURE_LAT", int256(40712776))); // NYC default
        int256 treasureLng = int256(vm.envOr("TREASURE_LNG", int256(-74005974)));
        bytes32 salt = keccak256(abi.encodePacked(block.timestamp, msg.sender));
        
        bytes32 commitment = keccak256(abi.encodePacked(treasureLat, treasureLng, salt));
        uint256 initialPrize = vm.envOr("INITIAL_PRIZE", uint256(0.1 ether));

        vm.startBroadcast(deployerPrivateKey);

        TreasureHunt treasureHunt = TreasureHunt(payable(treasureHuntAddress));
        treasureHunt.startRound{value: initialPrize}(commitment);

        console.log("Round started!");
        console.log("Commitment:", vm.toString(commitment));
        console.log("Initial prize:", initialPrize);
        console.log("");
        console.log("=== SAVE THESE VALUES (needed for reveal) ===");
        console.log("Treasure Lat:", treasureLat);
        console.log("Treasure Lng:", treasureLng);
        console.log("Salt:", vm.toString(salt));

        vm.stopBroadcast();
    }
}
