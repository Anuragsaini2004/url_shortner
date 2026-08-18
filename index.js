const express=require('express');
const path=require('path');
const URL=require('./models/url');
const cookieParser=require('cookie-parser');
//middleware
const {restrictTologinpageonly,CheckAuth}=require("./middlewares/auth")
//routes
const urlRoutes=require('./routes/url');
const staticRouter=require('./routes/staticrouter');
const userRoute=require("./routes/user");

const {connectionTOMongoDB}=require('./connect');
connectionTOMongoDB('mongodb://127.0.0.1:27017/shorturl').then(()=>console.log('connected to mongodb'));

const app=express();
const PORT=8001;
//middleware
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended:false}));
//views
app.set('view engine','ejs');
app.set("views",path.resolve("./views"));

//app.get('/test',async(req,res)=>{
   // const allurls=await URL.find({});
    //return res.render("home",{
      //  urls:allurls,
    //})
//})

app.get('/url/:shortId',async(req,res)=>{
    const shortId=req.params.shortId;
    const entry=await URL.findOneAndUpdate({
        shortId,
    },
    {$push:{
        visitHistory:{timestamp:new Date()}
    }
    });
    res.redirect(entry.redirectId);

})
app.use("/url",restrictTologinpageonly,urlRoutes);
app.use("/",CheckAuth,staticRouter);
app.use("/user",userRoute);
app.listen(PORT,()=>console.log(`Server is running on port ${PORT}`));