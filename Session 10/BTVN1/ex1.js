let player = {
    name: "Messi",
    position: "Forward",
    age: 36,
    goals: 25,
    assists: 15
};

const showPlayerInfo = (playerObject) => {
    console.log("Tên:", playerObject.name);
    console.log("Vị trí:", playerObject.position);
    console.log("Tuổi:", playerObject.age);
    console.log("Bàn thắng mùa này:", playerObject.goals);
    console.log("Kiến tạo mùa này:", playerObject.assists);

    let totalContribution = playerObject.goals + playerObject.assists;
    console.log("Tổng đóng góp:", totalContribution);
};

showPlayerInfo(player);