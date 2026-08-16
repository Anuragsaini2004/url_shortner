const mongoose=require('mongoose');

const urlSchema=new mongoose.Schema({
    shortId:{
        type:String,
        required:true,
        unique:true,
    },
    redirectId:{
        type:String,
        required:true,
        unique:true,
        
    },
    visitHistory:[{
        timestamp:{
            type:Date,
            default:Date.now,
        }
    }],
},
{timestamps:true}
);
const URL=mongoose.model('url',urlSchema);
module.exports=URL;
