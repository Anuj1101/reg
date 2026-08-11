const express=require('express');
const authMiddleware = require('../middleware/authMiddleware');
const { profile, addNote, showAllNote, userNotes } = require('../controller/noteController');
const router=express.Router();
router.get('/',authMiddleware,profile);
router.post('/addnote',authMiddleware,addNote);
router.post('/showallnotes',showAllNote);
router.post('/mynotes',authMiddleware,userNotes)
module.exports=router