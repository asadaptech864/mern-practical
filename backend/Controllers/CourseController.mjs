import Course from "../Models/CourseModel.mjs";

let getAllCourses=async(req,res)=>{
    try {
    let courses = await Course.find();
    if (courses.length == 0) {
           res.status(404).json({message:"No courses found"});
    } else {
    
        res.status(200).json({
        message:"Our Courses",
        courses:courses,
    })
    } 
    } catch (error) {
       console.log(error) ;
       res.status(500).json({message:"Internal server errror"});
    }
    }

    let addCourse=async(req,res)=>{
            try {
            let newCourse = new Course({
                 title:req.body.title,
                 description:req.body.description,
                 price:req.body.price,
                 difficultyLevel:req.body.difficultyLevel,
            
            });
            let addcourse = await Course.insertOne(newCourse);
            if (!addcourse) {
                   res.status(404).json({message:"Failed to add course"});
            } else {
            
                res.status(200).json({
                message:"Course added successfully",
                course:addcourse,
            })
            } 
            } catch (error) {
               console.log(error) ;
               res.status(500).json({message:"Internal server errror"});
            }
            }

    const CourseController = {
        getAllCourses,
        addCourse,

    }
export default CourseController;