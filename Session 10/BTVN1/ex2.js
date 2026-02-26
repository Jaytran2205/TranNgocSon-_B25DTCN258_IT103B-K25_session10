let player = {
    name: "De Bruyne",
    position: "Midfielder",
    goals: 8,
    assists: 25,
    matchesPlayed: 35
};

const addPerformanceScore = (playerObject) => {
    let performance = (playerObject.goals + playerObject.assists) / playerObject.matchesPlayed;
    playerObject.performancePerMatch = performance;

    if (performance >= 1) {
        playerObject.isKeyPlayer = true;
    } else {
        playerObject.isKeyPlayer = false;
    }

    return playerObject;
};

addPerformanceScore(player);
console.log(player);