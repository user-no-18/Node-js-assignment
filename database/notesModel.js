import mongoose from "mongoose";

const notesModel = mongoose.Schema({
  title:{
    type:String,
    required:true
  },
  content:{
    type:String,
    required:true
  },
},{
    timestamps:true
})

const Notes = mongoose.model("Notes", notesModel)

export default Notes;