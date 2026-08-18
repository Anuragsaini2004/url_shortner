const shortid=require('shortid');
const URL=require('../models/url');
async function handlegenerateNewShortUrl(req,res){
    const body=req.body;
    if(!body.url) return res.status(400).json({error:'url is required'});
    const existing = await URL.findOne({ redirectId: body.url });

    if (existing) {
    return res.json({
      shortUrl:existing.shortId,
    });
  }

    const ShortId=shortid();
    await URL.create({
        shortId:ShortId,
        redirectId:body.url,
        visitHistory:[],
        CreatedBy:req.user._id,

    })
    return res.render("home",{
        shortUrl:ShortId,
    });



}
async function handleanalytics(req,res){
    const shortId=req.params.shortId;
    const result=await URL.findOne({shortId});
    return res.json({
        totalclicks:result.visitHistory.length,
        analytics:result.visitHistory,


    })
    

}
module.exports={
    handlegenerateNewShortUrl,
    handleanalytics,
}