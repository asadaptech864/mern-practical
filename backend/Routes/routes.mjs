import express from "express";
import CourseController from "../Controllers/CourseController.mjs";
const router = express.Router();

router
.get('/', (req,res) => {res.send('Hello Asad Riaz Ahmed Khan!');})
.get('/allcourses', CourseController.getAllCourses)
.post('/addcourse', CourseController.addCourse);

export default router;
