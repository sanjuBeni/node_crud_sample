import mongoose, { Schema } from "mongoose";

const userScheman = new Schema({
    name: {
      required: true,
      type: String,
      trim: true,
      lowercase: true,
      minLength: [3, "Full name must be 3 letters long"],
    },
    email: {
      required: true,
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
      match: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
    },
    mobile: {
        require: true,
        type: Number,
    }
}, {timestamps : true})

export const User = mongoose.model("User", userScheman);