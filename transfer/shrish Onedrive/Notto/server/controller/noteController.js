import { genai } from "../configs/genai.js";
import Note from "../models/Note.js";
import { GoogleGenerativeAI } from "@google/generative-ai";
import upload from "../config/multerConfig.js";

export const createNote = async (req, res) => {
  try {
    const { title, note } = req.body;

    if (!title || !note) {
      return res.status(400).json({ msg: "Please provide all details" });
    }

    const id = Date.now();

    // 👇 Cloudinary upload handled automatically by multer-storage-cloudinary
    const imageUrl = req.file ? req.file.path : null; 

    const noteData = new Note({
      _id: id,
      title,
      note,
      image: imageUrl,   // add image field in your Note model
    });

    await noteData.save();

    res.status(201).json({
      msg: "Note created successfully",
      note: noteData,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: `Internal Server Error: ${error}` });
  }
};

export const createNoteByAI = async(req,res)=>{
    try {
        let {prompt} = req.body;
        if(!prompt){
            return res.status(400).json({msg:`Pls give all details`})
        }
        prompt += " Remember that in the first line there should be the suitable title, then from the next line start the note and dont give any other extra text.";
        const id = Date.now();
         const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(prompt);
        const responseText = result.response.text();
        let i =0;
        let title = "";
        let note= "";
        for(i=0;i<responseText.length;i++){
            if(responseText[i]=='\n'){
                break;
            }
            if(responseText[i]=='*'){
                continue;
            }
            title+= responseText[i];

        }
        i++;
        while(i<responseText.length){
            if(responseText[i]!='*'){
                note+=responseText[i];
            }
            i++;
        }
        const noteData = new Note({_id:id,title:title,note:note})
        await noteData.save()
        res.status(201).json({
        msg:"Note created Successfully"
    });
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:`Internal Server Error :${error}`})
    }
}
export const getAllNotes  = async(req,res)=>{
    try {
        const notes = await Note.find();
        // console.log(`${notes}`)
        return res.status(201).json(notes)
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:`Internal Server Error :${error}`})
    }
}
export const deleteNote  = async(req,res)=>{
    try {
        
        const {id} = req.body;
        // console.log(id)
        await Note.findByIdAndDelete(id);
        return res.status(201).json({msg:'Note deleted successfully!'})
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:`Internal Server Error :${error}`})
    }
}
export const updateNote  = async(req,res)=>{
    try {
        
        const {id,title,note} = req.body;
        // console.log(id)
        await Note.findByIdAndUpdate(id,{title,note});
        return res.status(201).json({msg:'Note updated successfully!'})
    } catch (error) {
        console.log(error)
        return res.status(500).json({msg:`Internal Server Error :${error}`})
    }
}