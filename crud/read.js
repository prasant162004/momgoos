import dbConnect from "../config/db.js";
// find(),findOne()
const findUsers = async () => {
    try {
        const db = await dbConnect();
        const userCollection = db.collection("users");
        const users = await userCollection.find().toArray();
        console.log("Users:", users);
    } catch (error) {
        console.log("Read Error", error.message);
    }
}
findUsers();