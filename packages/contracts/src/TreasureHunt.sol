// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title TreasureHunt
 * @notice On-chain global treasure hunting game
 * @dev Players search for a hidden treasure by selecting coordinates and a search radius
 */
contract TreasureHunt is ReentrancyGuard, Ownable {
    // ============ Constants ============
    
    uint256 public constant WINNER_SHARE = 94; // 94%
    uint256 public constant CREATOR_SHARE = 1; // 1%
    uint256 public constant TREASURY_SHARE = 5; // 5%
    uint256 public constant COORDINATE_PRECISION = 1e6; // 6 decimal places
    
    // Radius tiers in kilometers (scaled by 1000 for precision)
    uint256[5] public RADIUS_TIERS = [
        10_000,   // 10 km
        25_000,   // 25 km
        50_000,   // 50 km
        100_000,  // 100 km
        250_000   // 250 km
    ];

    // ============ State Variables ============
    
    // Treasury address
    address public treasury;
    
    // Current round
    uint256 public currentRound;
    
    // Prize pool for current round
    uint256 public prizePool;
    
    // Total attempts across all rounds
    uint256 public totalAttempts;
    
    // Committed treasure location hash (lat + lng + salt)
    bytes32 public treasureCommitment;
    
    // Base cost per attempt (in wei)
    uint256 public baseCost;
    
    // Cost multiplier per radius tier (basis points, 10000 = 1x)
    uint256[5] public radiusCostMultipliers = [
        10_000,  // Tier 0: 1x
        25_000,  // Tier 1: 2.5x
        50_000,  // Tier 2: 5x
        100_000, // Tier 3: 10x
        200_000  // Tier 4: 20x
    ];
    
    // Fatigue multiplier per attempt (basis points added per attempt)
    uint256 public fatigueMultiplier = 500; // 5% increase per attempt
    
    // Player data
    mapping(address => uint256) public playerAttempts;
    mapping(address => uint256) public playerAttemptsThisRound;
    
    // Round history
    mapping(uint256 => RoundData) public rounds;
    
    // ============ Structs ============
    
    struct RoundData {
        address winner;
        uint256 prize;
        int256 treasureLat;
        int256 treasureLng;
        uint256 totalAttempts;
        uint256 startTime;
        uint256 endTime;
    }
    
    struct SearchResult {
        bool found;
        uint256 distance;
    }

    // ============ Events ============
    
    event RoundStarted(uint256 indexed round, bytes32 commitment, uint256 initialPrize);
    event SearchAttempt(
        address indexed player,
        uint256 indexed round,
        int256 latitude,
        int256 longitude,
        uint8 radiusTier,
        uint256 cost,
        bool found
    );
    event TreasureFound(
        address indexed winner,
        uint256 indexed round,
        uint256 prize,
        int256 treasureLat,
        int256 treasureLng
    );
    event PrizePoolIncreased(uint256 indexed round, uint256 amount, uint256 newTotal);

    // ============ Errors ============
    
    error InvalidCoordinates();
    error InvalidRadiusTier();
    error InsufficientPayment();
    error RoundNotActive();
    error TransferFailed();
    error ZeroAddress();
    error RadiusNotUnlocked();

    // ============ Constructor ============
    
    constructor(address _treasury, uint256 _baseCost) Ownable(msg.sender) {
        if (_treasury == address(0)) revert ZeroAddress();
        treasury = _treasury;
        baseCost = _baseCost;
    }

    // ============ External Functions ============
    
    /**
     * @notice Start a new round with a committed treasure location
     * @param commitment Hash of (latitude, longitude, salt)
     */
    function startRound(bytes32 commitment) external payable onlyOwner {
        currentRound++;
        treasureCommitment = commitment;
        prizePool = msg.value;
        
        rounds[currentRound].startTime = block.timestamp;
        
        emit RoundStarted(currentRound, commitment, msg.value);
    }
    
    /**
     * @notice Search for the treasure at a specific location
     * @param latitude Latitude scaled by COORDINATE_PRECISION
     * @param longitude Longitude scaled by COORDINATE_PRECISION
     * @param radiusTier The radius tier to use (0-4)
     */
    function search(
        int256 latitude,
        int256 longitude,
        uint8 radiusTier
    ) external payable nonReentrant returns (bool found) {
        // Validate inputs
        if (treasureCommitment == bytes32(0)) revert RoundNotActive();
        if (latitude < -90 * int256(COORDINATE_PRECISION) || latitude > 90 * int256(COORDINATE_PRECISION)) {
            revert InvalidCoordinates();
        }
        if (longitude < -180 * int256(COORDINATE_PRECISION) || longitude > 180 * int256(COORDINATE_PRECISION)) {
            revert InvalidCoordinates();
        }
        if (radiusTier > 4) revert InvalidRadiusTier();
        
        // Check if radius is unlocked
        uint8 maxRadius = getMaxUnlockedRadius(msg.sender);
        if (radiusTier > maxRadius) revert RadiusNotUnlocked();
        
        // Calculate and verify cost
        uint256 cost = getSearchCost(msg.sender, radiusTier);
        if (msg.value < cost) revert InsufficientPayment();
        
        // Update state
        playerAttempts[msg.sender]++;
        playerAttemptsThisRound[msg.sender]++;
        totalAttempts++;
        
        // Add to prize pool
        prizePool += msg.value;
        
        emit SearchAttempt(
            msg.sender,
            currentRound,
            latitude,
            longitude,
            radiusTier,
            msg.value,
            false // Will be updated if found
        );
        emit PrizePoolIncreased(currentRound, msg.value, prizePool);
        
        // Note: Actual verification happens off-chain or via reveal
        // This is a simplified version - in production, you'd use commit-reveal
        // or a VRF oracle for the actual treasure location check
        
        return false;
    }
    
    /**
     * @notice Reveal the treasure location and check if there's a winner
     * @dev Called by owner to end round and distribute prizes
     * @param treasureLat Actual treasure latitude
     * @param treasureLng Actual treasure longitude
     * @param salt Random salt used in commitment
     * @param winner Address of the winner (if any)
     * @param winnerLat Winner's search latitude
     * @param winnerLng Winner's search longitude
     * @param winnerRadius Winner's search radius tier
     */
    function revealAndDistribute(
        int256 treasureLat,
        int256 treasureLng,
        bytes32 salt,
        address winner,
        int256 winnerLat,
        int256 winnerLng,
        uint8 winnerRadius
    ) external onlyOwner nonReentrant {
        // Verify commitment
        bytes32 computedCommitment = keccak256(abi.encodePacked(treasureLat, treasureLng, salt));
        require(computedCommitment == treasureCommitment, "Invalid reveal");
        
        if (winner != address(0)) {
            // Verify winner's search would have found the treasure
            uint256 distance = calculateDistance(winnerLat, winnerLng, treasureLat, treasureLng);
            require(distance <= RADIUS_TIERS[winnerRadius], "Winner search invalid");
            
            // Distribute prizes
            uint256 winnerPrize = (prizePool * WINNER_SHARE) / 100;
            uint256 creatorPrize = (prizePool * CREATOR_SHARE) / 100;
            uint256 treasuryPrize = prizePool - winnerPrize - creatorPrize;
            
            // Store round data
            rounds[currentRound].winner = winner;
            rounds[currentRound].prize = winnerPrize;
            rounds[currentRound].treasureLat = treasureLat;
            rounds[currentRound].treasureLng = treasureLng;
            rounds[currentRound].totalAttempts = totalAttempts;
            rounds[currentRound].endTime = block.timestamp;
            
            // Reset for next round
            treasureCommitment = bytes32(0);
            prizePool = 0;
            
            // Transfer prizes
            (bool successWinner, ) = payable(winner).call{value: winnerPrize}("");
            if (!successWinner) revert TransferFailed();
            
            (bool successCreator, ) = payable(owner()).call{value: creatorPrize}("");
            if (!successCreator) revert TransferFailed();
            
            (bool successTreasury, ) = payable(treasury).call{value: treasuryPrize}("");
            if (!successTreasury) revert TransferFailed();
            
            emit TreasureFound(winner, currentRound, winnerPrize, treasureLat, treasureLng);
        }
    }

    // ============ View Functions ============
    
    /**
     * @notice Get the cost for a search attempt
     * @param player Address of the player
     * @param radiusTier The radius tier (0-4)
     * @return cost The total cost in wei
     */
    function getSearchCost(address player, uint8 radiusTier) public view returns (uint256) {
        if (radiusTier > 4) revert InvalidRadiusTier();
        
        uint256 attempts = playerAttemptsThisRound[player];
        
        // Base cost * radius multiplier * fatigue multiplier
        uint256 radiusMultiplier = radiusCostMultipliers[radiusTier];
        uint256 fatigueBonus = fatigueMultiplier * attempts;
        uint256 totalMultiplier = radiusMultiplier + fatigueBonus;
        
        return (baseCost * totalMultiplier) / 10_000;
    }
    
    /**
     * @notice Get the maximum unlocked radius tier for a player
     * @param player Address of the player
     * @return maxTier The maximum radius tier the player can use
     */
    function getMaxUnlockedRadius(address player) public view returns (uint8) {
        uint256 attempts = playerAttempts[player];
        
        if (attempts >= 10) return 4;
        if (attempts >= 5) return 3;
        if (attempts >= 3) return 2;
        if (attempts >= 1) return 1;
        return 0;
    }
    
    /**
     * @notice Get the radius in km for a tier
     * @param tier The radius tier (0-4)
     * @return radius The radius in km (scaled by 1000)
     */
    function getRadiusKm(uint8 tier) external view returns (uint256) {
        if (tier > 4) revert InvalidRadiusTier();
        return RADIUS_TIERS[tier];
    }

    // ============ Internal Functions ============
    
    /**
     * @notice Calculate approximate distance between two points
     * @dev Uses simplified equirectangular approximation (good enough for game purposes)
     * @return distance Distance in meters (scaled by 1000)
     */
    function calculateDistance(
        int256 lat1,
        int256 lng1,
        int256 lat2,
        int256 lng2
    ) internal pure returns (uint256) {
        // Convert to absolute differences
        int256 dLat = lat2 - lat1;
        int256 dLng = lng2 - lng1;
        
        if (dLat < 0) dLat = -dLat;
        if (dLng < 0) dLng = -dLng;
        
        // Approximate: 1 degree ≈ 111 km at equator
        // Scale factor: 111 * 1000 = 111000 meters per degree
        // Our coordinates are scaled by 1e6, so:
        // distance = sqrt(dLat^2 + dLng^2) * 111000 / 1e6
        
        uint256 dLatU = uint256(dLat);
        uint256 dLngU = uint256(dLng);
        
        // Simplified distance (not accounting for longitude scaling by latitude)
        uint256 sumSquares = (dLatU * dLatU) + (dLngU * dLngU);
        uint256 distance = sqrt(sumSquares) * 111; // km scaled by 1e3 (matching RADIUS_TIERS)
        
        return distance;
    }
    
    /**
     * @notice Integer square root (Babylonian method)
     */
    function sqrt(uint256 x) internal pure returns (uint256) {
        if (x == 0) return 0;
        
        uint256 z = (x + 1) / 2;
        uint256 y = x;
        
        while (z < y) {
            y = z;
            z = (x / z + z) / 2;
        }
        
        return y;
    }

    // ============ Admin Functions ============
    
    function setBaseCost(uint256 _baseCost) external onlyOwner {
        baseCost = _baseCost;
    }
    
    function setTreasury(address _treasury) external onlyOwner {
        if (_treasury == address(0)) revert ZeroAddress();
        treasury = _treasury;
    }
    
    function setFatigueMultiplier(uint256 _fatigueMultiplier) external onlyOwner {
        fatigueMultiplier = _fatigueMultiplier;
    }
    
    /**
     * @notice Emergency withdraw (only if no active round)
     */
    function emergencyWithdraw() external onlyOwner {
        require(treasureCommitment == bytes32(0), "Round active");
        (bool success, ) = payable(owner()).call{value: address(this).balance}("");
        if (!success) revert TransferFailed();
    }
    
    receive() external payable {
        prizePool += msg.value;
        emit PrizePoolIncreased(currentRound, msg.value, prizePool);
    }
}
