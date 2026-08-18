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
    CreatedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users",
    }
},
{timestamps:true}
);
const URL=mongoose.model('url',urlSchema);
module.exports=URL;
