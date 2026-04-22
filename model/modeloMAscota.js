import mongoose from "mongoose";

const mascotaSchema = new mongoose.Schema(
    {
        name:{type:String, required : true},
        type:{type:String, required : true},
        raze:{type:String, required : true},
        img:{type:String, required : true},
    }
)

export default mongoose.model("Mascota", mascotaSchema);