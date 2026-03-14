import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  title: String,

  description: String,

  status: {
    type: String,
    enum: ["pending", "in-progress", "completed"],
    default: "pending"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

export default mongoose.models.Task ||
mongoose.model("Task", TaskSchema);