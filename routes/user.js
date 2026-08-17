const express=require('express');
const router=express.Router();
const {handleUsersignup}=require('../controllers/user');

router.post("/",handleUsersignup)

module.exports=router;
