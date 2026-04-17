import dbConnect from "../config/db.js";
// insertOne(), insertMany();
const insertMany = async () => {
    try {
        const db = await dbConnect();
        const userCollection = db.collection("users");
        const users = [{ name: "xyz", email: "xyz1@gmail.com", password: "123345", gender: "F" },
        { name: "xyz", email: "xyz2@gmail.com", password: "123345", gender: "F" },
        { name: "xyz", email: "xyz3@gmail.com", password: "123345", gender: "F" }];
        const createdUsers = await userCollection.insertMany(users);
        console.log("Users has been created successfully", createdUsers.insertedIds);
    } catch (error) {
        console.log("Insertion error", error.message);
    }
}
insertMany();

const insertOne = async () => {
    try {
        const db = await dbConnect();
        const userCollection = db.collection("users");
        const user = { name: "xyz", email: "xyz@gmail.com", password: "123345", gender: "F" };
        const createdUser = await userCollection.insertOne(user);
        console.log("User has been created successfully", createdUser.insertedId);
    } catch (error) {
        console.log("Insertion error", error.message);
    }
}
