import mongoose from "mongoose";

const userPosts = new mongoose.Schema({
    username :{
        type: String,
        required: [true, "username is required"],
    },
    content :{
         type: String,
         required: [true, "content is required"],
    }
});
export default mongoose.model("Posts", userPosts);