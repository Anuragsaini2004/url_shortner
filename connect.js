const mongoose=require('mongoose');
async function connectionTOMongoDB(url){
    return mongoose.connect(url);

};
module.exports={connectionTOMongoDB};