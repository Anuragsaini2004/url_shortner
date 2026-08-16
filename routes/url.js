const express=require('express');
const router=express.Router();
const {handlegenerateNewShortUrl,handleanalytics}=require('../controllers/url');
router.post('/',handlegenerateNewShortUrl);
router.get('/analytics/:shortId',handleanalytics);
module.exports=router;