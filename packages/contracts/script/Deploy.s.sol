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

        // Chainlink VRF V2.5 config
        // Base Sepolia coordinator: 0x5C210eF41CD1a72de73bF76eD3C0B4493E74A5d4
        // Base Sepolia key hash (500 gwei): 0x9e1344a1247c8a1785d0a4681a27152bffdb43666ae5bf7d14d24a5efd44bf71
        address vrfCoordinator = vm.envAddress("VRF_COORDINATOR");
        bytes32 keyHash = vm.envBytes32("VRF_KEY_HASH");
        uint256 subId = vm.envUint("VRF_SUBSCRIPTION_ID");

        vm.startBroadcast(deployerPrivateKey);

        TreasureHunt treasureHunt = new TreasureHunt(treasury, baseCost, vrfCoordinator, keyHash, subId);

        console.log("TreasureHunt deployed to:", address(treasureHunt));
        console.log("Treasury:", treasury);
        console.log("Base cost:", baseCost);
        console.log("VRF Coordinator:", vrfCoordinator);
        console.log("VRF Subscription ID:", subId);
        console.log("");
        console.log("Next steps:");
        console.log("1. Add this contract as a VRF consumer at vrf.chain.link");
        console.log("2. Run RequestNewRound to start the first round");

        vm.stopBroadcast();
    }
}

/// @notice Request Chainlink VRF to generate random treasure coordinates and start a new round.
/// @dev The round goes live ~1-3 blocks after this call (when VRF callback fires).
/// Required env vars: TREASURE_HUNT_ADDRESS, PRIVATE_KEY
/// Optional: INITIAL_PRIZE (default 0.1 ETH)
contract RequestNewRound is Script {
    function run() public {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        address treasureHuntAddress = vm.envAddress("TREASURE_HUNT_ADDRESS");
        uint256 initialPrize = vm.envOr("INITIAL_PRIZE", uint256(0.1 ether));

        vm.startBroadcast(deployerPrivateKey);

        TreasureHunt(payable(treasureHuntAddress)).requestNewRound{value: initialPrize}();

        vm.stopBroadcast();

        console.log("VRF randomness requested.");
        console.log("Initial prize:", initialPrize);
        console.log("Wait 1-3 blocks for Chainlink fulfillment.");
        console.log("Watch for RoundStarted event on basescan to confirm the round is live.");
    }
}

/// @notice End a round once a winner is found (or with no winner to roll prize to treasury).
/// @dev Treasure coordinates come from the on-chain VRF data -- no lat/lng needed here.
/// Required env vars:
///   TREASURE_HUNT_ADDRESS, PRIVATE_KEY
///   WINNER_ADDRESS                           (zero address = no winner this round)
///   WINNER_LAT, WINNER_LNG, WINNER_RADIUS    (winner's winning search params; ignored if no winner)
contract RevealAndDistribute is Script {
    function run() public {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        address treasureHuntAddress = vm.envAddress("TREASURE_HUNT_ADDRESS");

        address winner = vm.envOr("WINNER_ADDRESS", address(0));
        int256 winnerLat = int256(vm.envOr("WINNER_LAT", int256(0)));
        int256 winnerLng = int256(vm.envOr("WINNER_LNG", int256(0)));
        uint8 winnerRadius = uint8(vm.envOr("WINNER_RADIUS", uint256(0)));

        console.log("Winner:", winner);

        vm.startBroadcast(deployerPrivateKey);

        TreasureHunt(payable(treasureHuntAddress)).revealAndDistribute(
            winner, winnerLat, winnerLng, winnerRadius
        );

        vm.stopBroadcast();

        if (winner != address(0)) {
            console.log("Round ended -- treasure found, prizes distributed.");
        } else {
            console.log("Round ended -- no winner, prize rolled to treasury.");
        }
        console.log("Call RequestNewRound to start the next round.");
    }
}
