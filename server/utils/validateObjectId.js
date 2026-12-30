import mongoose from "mongoose";

export const validateObjectId = (id)=>{
    const validateId = mongoose.isValidObjectId(id)
    if(!validateId){
        throw new Error("Invalid task ID")
    }
}