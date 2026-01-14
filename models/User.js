import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "කරුණාකර නම ඇතුළත් කරන්න"],
    },
    email: {
      type: String,
      required: [true, "කරුණාකර Email එක ඇතුළත් කරන්න"],
      unique: true, // එකම email එකෙන් දෙන්නෙක්ට register වෙන්න බැහැ
    },
    password: {
      type: String,
      required: [true, "කරුණාකර Password එකක් ඇතුළත් කරන්න"],
    },
  },
  {
    timestamps: true, // createdAt & updatedAt auto
  }
);

const User = mongoose.model("User", userSchema);

export default User;
