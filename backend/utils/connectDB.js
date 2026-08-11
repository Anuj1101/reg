const mongoose = require("mongoose");
const connectDB = () => {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(()=>console.log("database Connected"))
    .catch((err) => {
      console.log("got some error connecting:", err.message);
    });
};
module.exports=connectDB