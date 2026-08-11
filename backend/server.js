const express=require('express');
const authRoutes=require('./routes/authRoutes');
const noteRoutes=require('./routes/noteRoutes');
const dotenv=require('dotenv');
dotenv.config()
const connectDB = require('./utils/connectDB');
const app =express()
app.use(express.json())
connectDB();
app.use('/auth',authRoutes);
app.use('/note',noteRoutes);
const port=process.env.PORT
app.listen(port,()=>{
    console.log('server is connected')
})