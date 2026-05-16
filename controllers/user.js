const express = require("express");
const router=express.Router();
const User=require("../models/user.js")
const passport=require("passport")


module.exports.signup=async(req,res)=>{
    try{
        let {username,email,password}=req.body;
        // console.log(username,email,password)
        const newUser=new User({username,email})
        result = await User.register(newUser,password)
        req.login(result,(err)=>{
            if(err){
                next(err)
            }
            else{
                req.flash("success","User registered successfully")
                res.redirect("/listing")
                return
            }
        })


        // res.redirect("/listing")
        // req.flash("success","User registered successfully")
    }

    catch(e){
        console.dir(e.message)
        // res.send("hello hello hello")
        req.flash("fail",e.message)
        res.redirect("/signup")
    }
}

module.exports.login=async(req,res)=>{
    req.flash("success","User logged in successfully")
    let finalUrl=res.locals.redirectUrl || "/listing"
    res.redirect(finalUrl);
}

module.exports.logout=(req,res,next)=>{
    if(!req.isAuthenticated()){
            req.flash("fail","You must be logged in to logout")
            return res.redirect("/listing")
        }
        else{
            req.logout((err)=>{
                if(err){
                    next(err)
                }
                req.flash("success","You are logged out now")
                res.redirect("/listing")
            })
        }
}
