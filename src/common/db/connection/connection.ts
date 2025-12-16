import { ENV } from "../../config/config";
import mongoose from "mongoose";


export async function connectDB() {
    try {
        await mongoose.set("debug", true)
        await mongoose.connect(ENV.DB_URL)
            .then(() => {
                console.log("\nMongodb database connected!!!", `\tDATABASE: ${ENV.DB_URL}\n`);
            })
            .catch((e) => { console.log("Error in connecting database Postgres : ", e) })
    } catch (e) {
        console.log("Error database ", e);
    }
}
