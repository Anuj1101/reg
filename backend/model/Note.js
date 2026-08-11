const mongoose=require('mongoose');
const User=require('./User')
const noteSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    title:{
        type:String,
        required:true
    },
    desc:{
        type:String,
        required:true,
    }
},{timestamps:true})
module.exports=mongoose.model("Note",noteSchema)