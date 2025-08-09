import mongoose from "mongoose";
const { Schema } = mongoose;

const coursesSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  price: Number,
  difficultyLevel: { type: String, enum: ['beginner', 'medium', 'expert'] },
  createdAt: { type: Date, default: Date.now }
});

const Course = mongoose.model("Course", coursesSchema);
export default Course; 
