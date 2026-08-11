const Note = require("../model/Note");

const profile=(req,res)=>{
    const {id,name,email}=req.user;
    res.status(200).json({
        message:"authorised successfully",
        name,
        email,
        success:true
    })
}
const addNote=async(req,res)=>{
    try {
        const {id,name,mail}=req.user;
        const {title,desc}=req.body;
        const note=await Note.create({title,desc})
        return res.status(201).json({message:"new note created successfully",
            success:true,
            note
        })
    } catch (err) {
        return res.status(500).json({message:err.message,
            success:false
         })
    }
}
const showAllNote=async(req,res)=>{
    try {
        const notes=await Note.find();
        if(!notes||notes.count()==0)return res.status(400).json({message:"no notes found",
            success:false
        })
        return res.status(200).json({message:"notes found",
            notes,
            success:true
        })
    } catch (err) {
        return res.status(500).json({message:err.message,
            success:false,
        })
    }
}
const userNotes=async(req,res)=>{
    try {
        const {id,name,email}=req.user;
        const note=await Note.findById(id);
        if(!notes||notes.count()==0)return res.status(400).json({message:"no notes found",
            success:false
        })
        return res.status(200).json({message:"notes found",
            notes,
            success:true
        })
    } catch (err) {
         return res.status(500).json({message:err.message,
            success:false
         })   
    }
}
module.exports={profile,showAllNote,userNotes,addNote}