module.exports.isLoggedIn=(req,res,next)=>{
    if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl
        req.flash("fail","You must be logged in to do this")
        return res.redirect("/login")
    }
        else{
            next()
        }
    }
    

module.exports.saveRedirectUrl=(req,res,next)=>{
        if(req.session.redirectUrl){
            res.locals.redirectUrl=req.session.redirectUrl
        }

        next()
    }


module.exports.checkAuthor=async(req,res,next)=>{
        let {id}=req.params

        list=await listing.findById(id)

        if(!res.locals.currUser._id.equals(list.owner._id)){

            req.flash("fail","You don't have permission to edit or delete listing")
            res.redirect(`/listing/${id}/show`)
            return
        }
    next()
}


module.exports.reviewAuthor=async(req,res,next)=>{
        let {id,rvid}=req.params
        let rev=await review.findById(rvid)

        if(!res.locals.currUser._id.equals(rev.author._id)){

            req.flash("fail","You don't have permission to delete review")
            res.redirect(`/listing/${id}/show`)
            return
        }
        next()
}


let validatelisting = (req,res,next)=>{
    console.log(req.body)
        let result=newschema.validate(req.body);
        if(result.error){
            throw new ExpressErr(500,result.error)
        }
        else{
            next();
        }
}
