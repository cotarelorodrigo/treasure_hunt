// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test, console} from "forge-std/Test.sol";
import {TreasureHunt} from "../src/TreasureHunt.sol";
import {VRFCoordinatorV2_5Mock} from
    "@chainlink/contracts/src/v0.8/vrf/mocks/VRFCoordinatorV2_5Mock.sol";

contract TreasureHuntTest is Test {
    TreasureHunt public game;
    VRFCoordinatorV2_5Mock public vrfCoordinator;

    address public owner = address(1);
    address public treasury = address(2);
    address public player1 = address(3);
    address public player2 = address(4);

    uint256 public constant BASE_COST = 0.001 ether;
    bytes32 public constant KEY_HASH = keccak256("test_key_hash");

    uint256 public subId;

    // VRF random word used in tests — produces deterministic coordinates
    // lat = (RAND % 180_000_000) - 90_000_000 = 123_456_789 % 180_000_000 - 90_000_000 = 33_456_789
    // lng = ((RAND >> 128) % 360_000_000) - 180_000_000 = 0 - 180_000_000 = -180_000_000
    uint256 public constant TEST_RANDOM_WORD = 123_456_789;

    function setUp() public {
        // Deploy mock VRF coordinator
        vrfCoordinator = new VRFCoordinatorV2_5Mock(0.1 ether, 1e9, 4e15);

        // Create and fund a subscription
        subId = vrfCoordinator.createSubscription();
        vrfCoordinator.fundSubscription(subId, 10 ether);

        // Deploy game contract
        vm.prank(owner);
        game = new TreasureHunt(treasury, BASE_COST, address(vrfCoordinator), KEY_HASH, subId);

        // Register game as a VRF consumer
        vrfCoordinator.addConsumer(subId, address(game));

        // Fund actors
        vm.deal(player1, 10 ether);
        vm.deal(player2, 10 ether);
        vm.deal(owner, 10 ether);
    }

    /// @dev Helper: start a round and fulfill the VRF callback with TEST_RANDOM_WORD
    function _startRound(uint256 initialPrize) internal {
        vm.prank(owner);
        game.requestNewRound{value: initialPrize}();

        // The mock assigns requestId = 1 for the first request
        uint256[] memory words = new uint256[](1);
        words[0] = TEST_RANDOM_WORD;
        vrfCoordinator.fulfillRandomWordsWithOverride(1, address(game), words);
    }

    function test_Deployment() public view {
        assertEq(game.owner(), owner);
        assertEq(game.treasury(), treasury);
        assertEq(game.baseCost(), BASE_COST);
        assertEq(game.currentRound(), 0);
        assertEq(game.roundActive(), false);
    }

    function test_RequestAndFulfillRound() public {
        _startRound(1 ether);

        assertEq(game.currentRound(), 1);
        assertEq(game.prizePool(), 1 ether);
        assertEq(game.roundActive(), true);
    }

    function test_RoundStartedEventEmitted() public {
        vm.prank(owner);
        game.requestNewRound{value: 1 ether}();

        uint256[] memory words = new uint256[](1);
        words[0] = TEST_RANDOM_WORD;

        vm.expectEmit(true, false, false, false, address(game));
        emit TreasureHunt.RoundStarted(1, bytes32(0), 1 ether);

        vrfCoordinator.fulfillRandomWordsWithOverride(1, address(game), words);
    }

    function test_Search() public {
        _startRound(1 ether);

        uint256 cost = game.getSearchCost(player1, 0);

        vm.prank(player1);
        game.search{value: cost}(40_000_000, -74_000_000, 0);

        assertEq(game.playerAttempts(player1), 1);
        assertEq(game.totalAttempts(), 1);
        assertGt(game.prizePool(), 1 ether);
    }

    function test_RadiusUnlocking() public {
        assertEq(game.getMaxUnlockedRadius(player1), 0);

        _startRound(1 ether);

        for (uint256 i = 0; i < 3; i++) {
            uint256 cost = game.getSearchCost(player1, 0);
            vm.prank(player1);
            game.search{value: cost}(int256(i * 1_000_000), int256(i * 1_000_000), 0);
        }

        assertEq(game.getMaxUnlockedRadius(player1), 2);
    }

    function test_SearchCostIncreasesWithFatigue() public {
        _startRound(1 ether);

        uint256 firstCost = game.getSearchCost(player1, 0);

        vm.prank(player1);
        game.search{value: firstCost}(40_000_000, -74_000_000, 0);

        uint256 secondCost = game.getSearchCost(player1, 0);
        assertGt(secondCost, firstCost, "Cost should increase with fatigue");
    }

    function test_SearchCostIncreasesWithRadius() public view {
        uint256 tier0Cost = game.getSearchCost(player1, 0);
        uint256 tier1Cost = game.getSearchCost(player1, 1);
        uint256 tier2Cost = game.getSearchCost(player1, 2);

        assertLt(tier0Cost, tier1Cost);
        assertLt(tier1Cost, tier2Cost);
    }

    function test_RevertSearchWhenNoRound() public {
        uint256 cost = game.getSearchCost(player1, 0);
        vm.prank(player1);
        vm.expectRevert(TreasureHunt.RoundNotActive.selector);
        game.search{value: cost}(40_000_000, -74_000_000, 0);
    }

    function test_RevertInvalidCoordinates() public {
        _startRound(1 ether);

        uint256 cost = game.getSearchCost(player1, 0);
        vm.prank(player1);
        vm.expectRevert(TreasureHunt.InvalidCoordinates.selector);
        game.search{value: cost}(100_000_000, 0, 0); // 100 degrees is invalid
    }

    function test_RevertInsufficientPayment() public {
        _startRound(1 ether);

        vm.prank(player1);
        vm.expectRevert(TreasureHunt.InsufficientPayment.selector);
        game.search{value: 0}(40_000_000, -74_000_000, 0);
    }

    function test_RevertLockedRadius() public {
        _startRound(1 ether);

        uint256 cost = game.getSearchCost(player1, 4);
        vm.prank(player1);
        vm.expectRevert(TreasureHunt.RadiusNotUnlocked.selector);
        game.search{value: cost}(40_000_000, -74_000_000, 4);
    }

    function test_RevertRequestNewRoundWhenActive() public {
        _startRound(1 ether);

        vm.prank(owner);
        vm.expectRevert("Round already active");
        game.requestNewRound{value: 1 ether}();
    }

    function test_OnlyOwnerCanRequestRound() public {
        vm.prank(player1);
        vm.expectRevert();
        game.requestNewRound{value: 1 ether}();
    }

    function test_RevealAndDistributeNoWinner() public {
        _startRound(1 ether);

        uint256 treasuryBefore = game.treasuryBalance();

        vm.prank(owner);
        game.revealAndDistribute(address(0), 0, 0, 0);

        assertEq(game.roundActive(), false);
        assertGt(game.treasuryBalance(), treasuryBefore);
        assertEq(game.prizePool(), 0);
    }

    function testFuzz_SearchCost(uint8 radiusTier, uint8 attempts) public view {
        vm.assume(radiusTier <= 4);

        uint256 cost = game.getSearchCost(address(uint160(attempts)), radiusTier);
        assertGt(cost, 0);
    }
}
