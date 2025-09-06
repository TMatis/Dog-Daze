/** @format */

let fileSysRef = require("fs");
//let dogsData = fileSysRef.readFileSync("Module 2/Humane_dogs/dogs.json");

fileSysRef.readFile("./dogs.json", "utf-8", (error, data) => { 
    //console.log(data);
    let test = JSON.parse(data);
    //console.log(test);
    //console.log(test.Dogs_Info[0].name);
    test.Dogs_Info.forEach(dog => {
        console.log(`${dog.name} is a ${dog.breed} that is ${dog.age} old.`);
    });
});

