const express=require('express');
const path=require('path');
const urlRoutes=require('./routes/url');
const URL=require('./models/url');
const staticRouter=require('./routes/staticrouter');
const {connectionTOMongoDB}=require('./connect');
connectionTOMongoDB('mongodb://127.0.0.1:27017/shorturl').then(()=>console.log('connected to mongodb'));

const app=express();
const PORT=8001;
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.set('view engine','ejs');
app.set("views",path.resolve("./views"));
app.use("/",staticRouter);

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
app.use("/url",urlRoutes);
app.listen(PORT,()=>console.log(`Server is running on port ${PORT}`));