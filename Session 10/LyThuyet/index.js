let array =[]; //Thong qua index
console.log(typeof  array);


// Object : 
//Thuoc tinh (key - ten cua thuoc tinh  : value gia tri cua thuoc tinh)
// Khoi tao Object
let person = {};


let person_v2 = {
    id : 0,
    fullName : "Dat be bong",
    age: 19,
    sex: "Male",
}; 

console.log(person_v2);

//CRUD : create - read - update - delete

// read

// DOT notation vs Bracket notation 
// Cách 1 : Dot notation
console. log( `Tên của bạn là : ${person_v2. fullName}` );
// console. log( Tên của bạn là v2 : ${person_v2. full name}'

// Cách 2: Bracket notation
console. log( `Tên của bạn theo cach 2 là : ${person_v2["fullname"]}`);

// Create
person_v2.email = "datdz@gmail.com";
person_v2.handleSay = () => {
console. log("Xin chào các bạn mình là đạt bé bỏng");
};



//update 
person_v2.age = 20;

//delete

delete person_v2 [ "full name"];
console.log(person_v2);

let animaldog = { 
    name: "Join",
    age : 2,

};


let animalCat = {
    ...animaldog,
    age: 3, 
     id : 0,
};


console.log(animalCat);

//Array Object

const players = [
    {id : 0 , name : "Dat be bong", age: 19, goals: -1},
    { id: 1 , name : "beu" , age : 19, goals: 0 },
];
// In ra cac cau thu ghi ban phan luoi nha (goal<0)
// Hien thi ra ten , so ban phan luoi
let listplayers = players.filter((player) => {
    return player.goals < 0; 
});
listplayers.forEach( (player) => {
    console.log(`${player.name} - ${player.goals}`);
    
});


//Object lồng

let person_max = {
    id: 1,
    fullName: {
        firstName : "Dat",
        lastname : " Be Bong",
    },
};
 console.log(person_max.fullName.firstName);
 

 // Duyet qua object
 console.log(Object.keys(person_v2));
 console.log(Object.values(person_v2));
 console.log(Object.entries(person_v2));


 for (const [key, value] of Object.entries(person_v2)) {
    console.log(key,value);
    
 }



 