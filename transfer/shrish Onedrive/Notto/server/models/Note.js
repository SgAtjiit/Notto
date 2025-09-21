import mongoose  from "mongoose";
const noteSchema = new mongoose.Schema(({
    _id: { type: String, required: true },
    title: { type: String, required: true },
    note: { type: String, required: true },
    image:{type:String,required:false}

}),{timestamps:true})
const Note = mongoose.model('Note',noteSchema)
export default Note