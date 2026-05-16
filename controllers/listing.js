const listing = require("../models/listing.js");


module.exports.index=async(req,res)=>{
    let lists= await listing.find()
    res.render("htmls/listing",{lists})
    // console.log(lists)
    console.log("all ok")
}

module.exports.show=async(req,res)=>{
    let {id}=req.params;
    if(await listing.findById(id)!=null){
        const list = await listing.findById(id).populate({path:"reviews",populate:({path:"author"})}).populate("owner").populate("reviews.author")
        res.render("htmls/show",{list})
    }
    
    else{
        console.log("i got my list that i wanted")
        req.flash("fail","List doesn't exist or deleted")

        res.redirect("/listing")

    }
    // console.log(list)
    // if(!list){
    //     res.redirect("/listing")
    // }
    // console.log(list.id)
}

module.exports.editGet=async(req,res)=>{
    console.log("on the edit form")
    let {id}=req.params
    if(await listing.findById(id)!=null){
        let editlist= await listing.findById(id)
        let orignalImageUrl=editlist.image.url;
        newImageUrl=orignalImageUrl.replace("/upload","/upload/h_150,w_180")
        res.render("htmls/edit",{editlist,newImageUrl})
    }
    else{
        console.log("i got my list that i wanted")
        req.flash("fail","List doesn't exist or deleted")
        res.redirect("/listing")
        return
    }

}

module.exports.editPost=async (req,res)=>{
        let {id}=req.params;
        if(typeof(req.file)!="undefined"){
            let url=req.file.path;
            let filename=req.file.filename;
            // res.send(req.file)
            console.log(url,"...............",filename)
            // res.send("i got my result")
            req.body.image={url,filename}
        }
        result=await listing.updateOne({_id:id},req.body)
        console.log(result)
        // res.send("got it ")
        req.flash("success","List edited successfully")
        res.redirect(`/listing/${id}/show`)
}

module.exports.delete=async (req,res)=>{
    let {id}=req.params
    await listing.findByIdAndDelete(id)
    req.flash("success","List deleted successfully")

    res.redirect("/listing")
}

module.exports.createPost = async (req,res,next)=>{
        let url=req.file.path;
        let filename=req.file.filename;
        req.body.image={url,filename}
        data1=new listing(req.body)
        data1.owner=req.user._id
        await data1.save()
        req.flash("success","New list created")
        res.redirect("/listing")
}