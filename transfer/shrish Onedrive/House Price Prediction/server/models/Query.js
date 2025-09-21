import mongoose from "mongoose"
const querySchema = new mongoose.Schema(({
    _id: { type: String, required: true },
    area_num: { type: Number, required: true },
    bedRoom_num: { type: Number, required: true },
    bathroom_num: { type: Number, required: true },
    balcony_num: { type: Number, required: true },
    facing: { type: String, required: true },
    age: { type: String, required: true },
    location: { type: String, required: true },
    predicted_price: { type: Number, required: false }
}),{timestamps:true});
const Query = mongoose.model('Query',querySchema);
export default Query;