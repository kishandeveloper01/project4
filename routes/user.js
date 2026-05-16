
const express = require("express");
const router=express.Router();
const User=require("../models/user.js")
const passport=require("passport")


const {isLoggedIn,saveRedirectUrl}=require("../middleware.js")
const userController=require("../controllers/user.js")


// signup get route

router.route("/signup")
.get((req,res)=>{
    res.render("htmls/signup.ejs")
})
.post(wrap(userController.signup));

// router.get("/signup",(req,res)=>{
//     res.render("htmls/signup.ejs")
// })


// signup post route
// router.post("/signup",wrap(userController.signup))


// login get route

router.route("/login")
.get((req,res)=>{
    res.render("htmls/login.ejs")
})
.post(saveRedirectUrl,passport.authenticate("local",
{failureRedirect:"/login",failureFlash:true}
),userController.login);

// router.get("/login",(req,res)=>{
//     res.render("htmls/login.ejs")
// })


// login post route

// router.post("/login",saveRedirectUrl,passport.authenticate("local",
// {failureRedirect:"/login",failureFlash:true}
// ),userController.login)



// logout route


router.get("/logout",userController.logout)


module.exports=router