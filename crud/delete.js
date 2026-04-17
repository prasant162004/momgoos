import dbConnect from "../config/db.js";
const deleteUser = async () => {
    try {
        const db = await dbConnect();
        const userCollection = db.collection("users");
        const deletedUser = await userCollection.deleteOne({ email: "xyz2@gmail.com" });
        console.log("user has been deleted successfully", deletedUser.deletedCount);
    } catch (error) {
        console.log("Deletion Error", error.message);
    }
}
deleteUser();