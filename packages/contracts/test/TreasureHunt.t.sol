// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test, console} from "forge-std/Test.sol";
import {TreasureHunt} from "../src/TreasureHunt.sol";

contract TreasureHuntTest is Test {
    TreasureHunt public game;
    
    address public owner = address(1);
    address public treasury = address(2);
    address public player1 = address(3);
    address public player2 = address(4);
    
    uint256 public constant BASE_COST = 0.001 ether;
    
    // Test treasure location (New York City scaled by 1e6)
    int256 constant TREASURE_LAT = 40_712_776;
    int256 constant TREASURE_LNG = -74_005_974;
    bytes32 constant SALT = keccak256("test_salt");
    
    function setUp() public {
        vm.prank(owner);
        game = new TreasureHunt(treasury, BASE_COST);
        
        // Fund players
        vm.deal(player1, 10 ether);
        vm.deal(player2, 10 ether);
        vm.deal(owner, 10 ether);
    }
    
    function test_Deployment() public view {
        assertEq(game.owner(), owner);
        assertEq(game.treasury(), treasury);
        assertEq(game.baseCost(), BASE_COST);
        assertEq(game.currentRound(), 0);
    }
    
    function test_StartRound() public {
        bytes32 commitment = keccak256(abi.encodePacked(TREASURE_LAT, TREASURE_LNG, SALT));
        
        vm.prank(owner);
        game.startRound{value: 1 ether}(commitment);
        
        assertEq(game.currentRound(), 1);
        assertEq(game.prizePool(), 1 ether);
        assertEq(game.treasureCommitment(), commitment);
    }
    
    function test_Search() public {
        // Start round first
        bytes32 commitment = keccak256(abi.encodePacked(TREASURE_LAT, TREASURE_LNG, SALT));
        vm.prank(owner);
        game.startRound{value: 1 ether}(commitment);
        
        // Player searches
        uint256 cost = game.getSearchCost(player1, 0);
        
        vm.prank(player1);
        game.search{value: cost}(
            40_000_000, // Some location
            -74_000_000,
            0 // Smallest radius
        );
        
        assertEq(game.playerAttempts(player1), 1);
        assertEq(game.totalAttempts(), 1);
        assertGt(game.prizePool(), 1 ether); // Prize pool grew
    }
    
    function test_RadiusUnlocking() public {
        // New player starts with tier 0
        assertEq(game.getMaxUnlockedRadius(player1), 0);
        
        // After 1 attempt, tier 1 unlocked
        vm.prank(owner);
        // Simulate attempts by directly setting (in real contract this would be via search)
        // For this test, we'll do actual searches
        
        bytes32 commitment = keccak256(abi.encodePacked(TREASURE_LAT, TREASURE_LNG, SALT));
        vm.prank(owner);
        game.startRound{value: 1 ether}(commitment);
        
        // Do searches to unlock radii
        for (uint i = 0; i < 3; i++) {
            uint256 cost = game.getSearchCost(player1, 0);
            vm.prank(player1);
            game.search{value: cost}(int256(i * 1000000), int256(i * 1000000), 0);
        }
        
        assertEq(game.getMaxUnlockedRadius(player1), 2);
    }
    
    function test_SearchCostIncreasesWithFatigue() public {
        bytes32 commitment = keccak256(abi.encodePacked(TREASURE_LAT, TREASURE_LNG, SALT));
        vm.prank(owner);
        game.startRound{value: 1 ether}(commitment);
        
        uint256 firstCost = game.getSearchCost(player1, 0);
        
        // Do a search
        vm.prank(player1);
        game.search{value: firstCost}(40_000_000, -74_000_000, 0);
        
        uint256 secondCost = game.getSearchCost(player1, 0);
        
        assertGt(secondCost, firstCost, "Cost should increase with fatigue");
    }
    
    function test_SearchCostIncreasesWithRadius() public {
        bytes32 commitment = keccak256(abi.encodePacked(TREASURE_LAT, TREASURE_LNG, SALT));
        vm.prank(owner);
        game.startRound{value: 1 ether}(commitment);
        
        uint256 tier0Cost = game.getSearchCost(player1, 0);
        uint256 tier1Cost = game.getSearchCost(player1, 1);
        uint256 tier2Cost = game.getSearchCost(player1, 2);
        
        assertLt(tier0Cost, tier1Cost);
        assertLt(tier1Cost, tier2Cost);
    }
    
    function test_RevertInvalidCoordinates() public {
        bytes32 commitment = keccak256(abi.encodePacked(TREASURE_LAT, TREASURE_LNG, SALT));
        vm.prank(owner);
        game.startRound{value: 1 ether}(commitment);
        
        uint256 cost = game.getSearchCost(player1, 0);
        
        // Latitude out of range
        vm.prank(player1);
        vm.expectRevert(TreasureHunt.InvalidCoordinates.selector);
        game.search{value: cost}(100_000_000, 0, 0); // 100 degrees is invalid
    }
    
    function test_RevertInsufficientPayment() public {
        bytes32 commitment = keccak256(abi.encodePacked(TREASURE_LAT, TREASURE_LNG, SALT));
        vm.prank(owner);
        game.startRound{value: 1 ether}(commitment);
        
        vm.prank(player1);
        vm.expectRevert(TreasureHunt.InsufficientPayment.selector);
        game.search{value: 0}(40_000_000, -74_000_000, 0);
    }
    
    function test_RevertLockedRadius() public {
        bytes32 commitment = keccak256(abi.encodePacked(TREASURE_LAT, TREASURE_LNG, SALT));
        vm.prank(owner);
        game.startRound{value: 1 ether}(commitment);
        
        uint256 cost = game.getSearchCost(player1, 4);
        
        // New player trying to use tier 4
        vm.prank(player1);
        vm.expectRevert(TreasureHunt.RadiusNotUnlocked.selector);
        game.search{value: cost}(40_000_000, -74_000_000, 4);
    }
    
    function test_OnlyOwnerCanStartRound() public {
        bytes32 commitment = keccak256(abi.encodePacked(TREASURE_LAT, TREASURE_LNG, SALT));
        
        vm.prank(player1);
        vm.expectRevert();
        game.startRound{value: 1 ether}(commitment);
    }
    
    function testFuzz_SearchCost(uint8 radiusTier, uint8 attempts) public view {
        vm.assume(radiusTier <= 4);
        
        // Just verify it doesn't revert and returns something reasonable
        uint256 cost = game.getSearchCost(address(uint160(attempts)), radiusTier);
        assertGt(cost, 0);
    }
}
