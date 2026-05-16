const mongoose = require('mongoose');
// const {newschema} = require('../joi');
const {Schema}=mongoose;

const newschema=new mongoose.Schema({
    title:{
        type:String
    },
    description:{
        type:String
    },
    
    image:{
        url:String,
        filename:String
    },
    price:{
        type:Number
    },
    location:{
        type:String
    },
    country:{
        type:String
    },
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:"review"
        }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    category:{
        type:String,
        enum: ["trending","rooms","iconic-cities","mountains","castles","amazing-pools","camping","farms","arctic"]
        
    }
})


const review=require("./reviews.js")


newschema.pre("findOneAndDelete",async(li)=>{
    console.log("this is our pre middleware")
})


newschema.post("findOneAndDelete",async(li)=>{
    console.log("it is post middleware")
    
        if(li.reviews){
                await review.deleteMany({_id:{ $in:li.reviews}})
                console.log("post middleware work done")
            }
        else{
                console.log("else me aa gaya")
            }
            
        })

listing=new mongoose.model("listing",newschema)
module.exports=listing;