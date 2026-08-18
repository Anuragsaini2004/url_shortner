const express=require('express');
const router=express.Router();
const {handleUsersignup,handleUserlogin}=require('../controllers/user');

router.post("/",handleUsersignup)
router.post("/login",handleUserlogin)

module.exports=router;
