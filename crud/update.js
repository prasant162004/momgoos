import dbConnect from "../config/db.js";
//updateOne() updateMany()
const updateUser = async () => {
    try {
        const db = await dbConnect();
        const userCollection = db.collection("users");
        const updatedUser = await userCollection.updateOne(
            { email: "xyz@gmail.com" },
            { $set: { password: "12345@xhgcv" } })
        updatedUser.modifiedCount !== 0
            ? console.log("User has been updated successfully", updatedUser.modifiedCount)
            : console.log("Cant update");
    } catch (error) {
        console.log("Updation Error", error.message);
    }
}
updateUser();