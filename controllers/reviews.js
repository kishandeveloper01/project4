const listing=require("../models/listing.js");

const review=require("../models/reviews.js");


module.exports.create=async(req,res)=>{
    let {id}=req.params;
    let list= await listing.findById(id)
    let newreview=new review(req.body.review)
    newreview.author=res.locals.currUser._id
    list.reviews.push(newreview)

    result=await newreview.save()
    await list.save()

    // console.log("start")
    // result2=await review.findById("69e238e7f4a1eccea0b6db5a").populate("author")
    // console.log(result2)
    // console.log("end")


    res.redirect(`/listing/${id}/show`)
}

module.exports.delete=async(req,res)=>{
    let{id,rvid}=req.params;
    await listing.findByIdAndUpdate(id,{$pull:{reviews:rvid}})
    await review.findByIdAndDelete(rvid)
    console.log("deleting")
    res.redirect(`/listing/${id}/show`)
}