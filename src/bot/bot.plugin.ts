import fp from "fastify-plugin";
import { Context, Scenes, Telegraf } from "telegraf";
import { session } from "telegraf-session-mongodb";
import mongoose from "mongoose";
import { ENV } from "../common/config/config";
import { botStart } from "./bot.start";
import { mainScene } from "./scene/main.scene";
import { editProfileScene } from "./scene/profile/edit.profile.scene";
import { historyScene } from "./scene/history/history.scene";

export interface MyContext extends Context {
    scene: Scenes.SceneContextScene<MyContext>;
    Kamina: "Dasturchi",
    session: any
}

export const userBot: Telegraf<MyContext> = new Telegraf<MyContext>(ENV.BOT_TOKEN)


const stages = new Scenes.Stage<MyContext>([
    mainScene,
    editProfileScene,
    historyScene,
])

userBot.catch(async (err, ctx) => {
    console.error("Stage error:", err);
    await ctx.reply("⚠️ Noma'lum xatolik yuz berdi, iltimos qayta /start bosing.");
});

stages.command("start", botStart);

async function plugin(server, opt) {
    server.post("/" + ENV.BOT_TOKEN, (req, res) => res.reply({ root: true }))

    userBot.use(session(mongoose.connection.db, { collectionName: "sessions", sessionName: "session" }))


    userBot.use(stages.middleware());

    await server.register(require("@fastify/middie"));

    await server.register(userBot.webhookCallback("/" + ENV.BOT_TOKEN))

    userBot.start(async (ctx) => {
        await botStart(ctx)
    });

    userBot.launch();
}

export const userBotPlugin = fp(plugin);
