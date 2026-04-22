import mongoose from "mongoose";

const conectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("CONECTADOS DB")
    }catch{
        console.log("ERROR AL CONECTAR A LA DB")
        process.exit(1)
    }
}

export default conectDB