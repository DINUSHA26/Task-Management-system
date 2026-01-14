import mongoose from "mongoose";

const taskSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId, // User ගේ unique ID
      required: true,
      ref: "User", // User model එකට link කරනවා
    },
    title: {
      type: String,
      required: [true, "කරුණාකර Task එකේ නම ඇතුළත් කරන්න"],
    },
    description: {
      type: String,
    },
    status: {
      type: String,
      enum: ["Pending", "Completed"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

const Task = mongoose.model("Task", taskSchema);

export default Task;
