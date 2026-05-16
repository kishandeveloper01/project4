// if (process.env.NODE_ENV!="production")
require('dotenv').config()


let express= require("express")
let app=express()
let port=5000;
const mongoose = require('mongoose');
const {MongoStore} = require("connect-mongo");
// Agr is format me error aai to normal const MongoStore = ...

const User=require("./models/user.js")

const cookieParser=require("cookie-parser")
app.use(cookieParser("secretcode"))


const passport=require("passport")
const LocalStrategy=require("passport-local")


// const listing=require("./models/listing.js");

// const review=require("./models/reviews.js");


// const{newschema,reviewSchema}=require("./joi.js")

const listings=require("./routes/listing.js")
const reviews=require("./routes/reviews.js")

const userRouter=require("./routes/user.js")

let path=require("path")

app.use(express.static("public"))

app.set("views",path.join(__dirname,"views"))
app.set("view engine", "ejs")

app.use(express.urlencoded({extended:true}))

var methodOverride = require('method-override');
// const session = require("express-session");


app.use(methodOverride('_method'))
const db_url=process.env.ATLASDB_URL;


main()
.then(()=>{
    console.log("connection ok")
})
.catch((err)=>{
    console.log(err)
})


const session=require("express-session")


const store = MongoStore.create({
    mongoUrl:db_url,
    crypto:{
        secret: process.env.SECRET
    },
    touchAfter : 24 * 3600
})


store.on("error",(err)=>{
    console.log("Error occured some where",err)
})

let sessionOpts={
    store:store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now() + 7*24*60*60*1000
    }
}

app.use(session(sessionOpts))


const flash = require("connect-flash")

app.use(flash());


app.use(passport.initialize())
app.use(passport.session())


passport.use(new LocalStrategy(User.authenticate()))
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());



// const wrap=require("./utils/async.js")

// const ExpressErr=require("./utils/ExpressErr.js");  




// const mongoUrl='mongodb://127.0.0.1:27017/wanderlust';


async function main(){
    console.log("start")
    console.log(db_url)
    console.log("end")

    await mongoose.connect(db_url)
}
app.listen(port,(req,res)=>{
    console.log("app is listening")
})



app.get("/",(req,res)=>{
    res.render("htmls/home")
})




app.use((req,res,next)=>{
    res.locals.successMsg=req.flash("success")
    res.locals.failMsg=req.flash("fail")
    res.locals.error = req.flash("error")
    res.locals.currUser=req.user
    res.locals.path=req.path
    next()
})


// app.use((req,res,next)=>{
//     console.log(req)
//     next()
// })



// app.get("/demouser",async(req,res)=>{
//     let fakeuser=new User({
//         email:"abcd1234@gmail.com",
//         username:"abcd002"
//     })
//     let registeredUser=await User.register(fakeuser,"helloworld")
//     res.send(registeredUser)
// })

app.use("/listing",listings)

app.use("/listing",reviews)

app.use("/",userRouter)


// app.get("/getcookie",(req,res)=>{
//     res.cookie("city","orai",{signed:true})
//     res.send("i got my cookie")
//     // console.dir(req.cookies)
// })


// app.get("/verify",(req,res)=>{
//     console.log(req.signedCookies)
//     res.send("verified")
// })



// app.get("/cookie",(req,res)=>{
//     // req.session.count=1;
//     if(req.session.count){
//         req.session.count++;
//     }
//     else{
//         req.session.count=1;
//     }
//     res.send(`my name is kishan vishwarma ${req.session.count}`)
// })


// app.get("/register",(req,res)=>{
//     let{name="anonymous"}=req.query;
//     req.session.name=name;
//     if(name==="anonymous"){
//         req.flash("fail","User not registered")
//     }
//     else{
//         req.flash("success","User registered successfully")
//     }
//     res.redirect("/hello")
// })






// app.get("/hello",(req, res) => {
//     let name=req.session.name;
//     // let msg = req.flash("success");
//     res.render("session.ejs",{name})
//     // res.send(`hello uncle ${msg[0]}`)
// })




app.use((err,req,res,next)=>{
    console.log("yes sir sir sir")
    // next(new ExpressErr(410,"You are getting an error"))
    next(err)
})


app.use((err,req,res,next)=>{
    let{status,message}=err;
    res.render("error.ejs",{status,message})

})



// async function get(req,res){
//     // meri=await listing.findById("69c57052b84a9ebc1c77feef")
//     // console.log(meri.reviews)

//     // my=await listing.find({title:"okokokokok"})
//     // console.log(my)
//     // li=await listing.deleteMany({})
//     // console.log(li)
//     // console.log(li[0].image)
//     console.log("got it")
// }
// get()

// app.get("/ok",(req,res,next)=>{
//     console.log(req)
// })


