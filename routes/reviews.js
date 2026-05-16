

const wrap=require("../utils/async.js")

const{newschema,reviewSchema}=require("../joi.js")

const listing=require("../models/listing.js");

const review=require("../models/reviews.js");

const ExpressErr=require("../utils/ExpressErr.js");  

const express=require("express");
const router=express.Router({mergeParams:true});
const {isLoggedIn,reviewAuthor}=require("../middleware.js")


const reviewController=require("../controllers/reviews.js")



const validatereview=(req,res,next)=>{
        let result=reviewSchema.validate(req.body);
        if(result.error){
            throw new ExpressErr(500,result.error)
        }
        else{
            next();
        }
}


// Create reviews

router.post("/:id/review",isLoggedIn,validatereview,wrap(reviewController.create))

// Delete reviews


router.delete("/:id/review/:rvid",isLoggedIn,reviewAuthor,reviewController.delete)




module.exports=router