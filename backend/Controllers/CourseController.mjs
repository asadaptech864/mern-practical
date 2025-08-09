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
            const newCourse = new Course({
                 title:req.body.title,
                 description:req.body.description,
                 price:req.body.price,
                 difficultyLevel:req.body.difficultyLevel,
            });
            const savedCourse = await newCourse.save();
            if (!savedCourse) {
                   res.status(400).json({message:"Failed to add course"});
            } else {
                res.status(201).json({
                message:"Course added successfully",
                course:savedCourse,
            })
            } 
            } catch (error) {
               console.log(error) ;
               res.status(500).json({message:"Internal server errror"});
            }
            }

    // Search and filter courses by difficulty and text/price
    let searchCourses = async (req, res) => {
        try {
            const {
                search = "",
                difficulty = "",
                difficultyLevel = "",
                minPrice = "",
                maxPrice = ""
            } = req.query;

            const normalizedDifficulty = (difficulty || difficultyLevel || "").toLowerCase();

            const filter = {};
            if (normalizedDifficulty) {
                filter.difficultyLevel = normalizedDifficulty;
            }

            // Price range filters
            const priceFilter = {};
            if (minPrice !== "" && !Number.isNaN(Number(minPrice))) {
                priceFilter.$gte = Number(minPrice);
            }
            if (maxPrice !== "" && !Number.isNaN(Number(maxPrice))) {
                priceFilter.$lte = Number(maxPrice);
            }
            if (Object.keys(priceFilter).length > 0) {
                filter.price = priceFilter;
            }

            // Search across title, description; if numeric, search price equality too
            const orQuery = [];
            if (search && String(search).trim() !== "") {
                const regex = new RegExp(String(search).trim(), "i");
                orQuery.push({ title: regex });
                orQuery.push({ description: regex });

                const numericSearch = Number(search);
                if (!Number.isNaN(numericSearch)) {
                    orQuery.push({ price: numericSearch });
                }
            }

            const mongoQuery = { ...filter };
            if (orQuery.length > 0) {
                mongoQuery.$or = orQuery;
            }

            const courses = await Course.find(mongoQuery).sort({ createdAt: -1 });
            return res.status(200).json({
                message: "Courses fetched",
                count: courses.length,
                courses
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Internal server error" });
        }
    }

    const CourseController = {
        getAllCourses,
        addCourse,
        searchCourses,

    }
export default CourseController;