import mongoose from "mongoose";
export default async function connection(){
    try {
        const URL=process.env.DB_URL+process.env.DB_NAME
        const db=await mongoose.connect(URL)
        console.log(`Database connected`);

        return db
        
    } catch (error) {
        console.log(`error in database integration`,error);
        
    }

}