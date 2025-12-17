import dotenv from "dotenv";

dotenv.config();

export const ENV = {
    PORT: Number(process.env.PORT),
    HOST: process.env.HOST,
    DB_URL: process.env.DB_URL,
    TOKEN_KEY: process.env.TOKEN_KEY,
    BOT_TOKEN: process.env.BOT_TOKEN,
}