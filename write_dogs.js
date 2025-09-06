/** @format */

let fileSystem = require("fs");

let dogs = {
    "Dogs_Info": 
        [
            {
                "name": "Axel",
                "gender": "male",
                "breed": "Terrier, American Pit Bull",
                "age": "3 years",
                "fixed": true
            },
                {
                "name": "Buddy",
                "gender": "male",
                "breed": "Terrier, Pit Bull",
                "age": "3 years",
                "fixed": true
            },

                {
                "name": "Ice Cube",
                "gender": "male",
                "breed": "Terrier, American Pit Bull",
                "age": "3 years",
                "fixed": true
            },

                {
                "name": "Roxxi",
                "gender": "female",
                "breed": "Terrier, American Pit Bull",
                "age": "2",
                "fixed": true
            },

                {
                "name": "Abby",
                "gender": "female",
                "breed": "Boxer",
                "age": "4 years",
                "fixed": true
            }
        ]
}

fileSystem.writeFile("./dogs2.json", JSON.stringify(dogs), (error) => {
    if (error) {
        console.log("Error writing file:", error);
    }
});
