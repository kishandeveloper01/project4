
const wrap=require("../utils/async.js")
const listing = require("../models/listing.js");
const{newschema}=require("../joi.js")
const ExpressErr=require("../utils/ExpressErr.js");  

const express=require("express");
const router=express.Router({mergeParams:true});

const {isLoggedIn,saveRedirectUrl,checkAuthor,validatelisting}=require("../middleware.js");
const { populate } = require("../models/user.js");

const listingController = require("../controllers/listing.js")
const multer  = require('multer')
const {storage}=require("../cloudConfig.js")
const upload = multer({storage})


// all listing route

router.route("/")
.get(wrap(listingController.index))
.post(isLoggedIn,upload.single('image'),wrap(listingController.createPost));








// show route
router.get("/:id/show",wrap(listingController.show));

// Edit route

router.get("/:id/edit",isLoggedIn,wrap(listingController.editGet))


router.patch("/:id",isLoggedIn,checkAuthor,upload.single('image'),wrap(listingController.editPost))


// Delete route

router.delete("/:id/delete",isLoggedIn,checkAuthor,wrap(listingController.delete))


// Create route

router.get("/new",isLoggedIn,(req,res)=>{
    console.log("on new form")
    console.log(req.user)
    res.render("htmls/new")
})

router.get("/filter/:fill",async(req,res)=>{
    let {fill}=req.params

    lists=await listing.find({category:fill})
    // console.log(lists)
    res.render("htmls/listing",{lists})
    // res.send(filist)
})


module.exports=router

