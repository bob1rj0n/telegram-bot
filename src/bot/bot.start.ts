import { Markup } from "telegraf";
import { HistoryModel } from "../common/db/model/history/history.model";
import { UserModel } from "../common/db/model/user/user.model";
import { SceneNames } from "../common/constant/scene.names";

/**
 * start function 
 */
export async function botStart(ctx?) {
    const startPayload = ctx.startPayload || ctx.message?.text?.split(" ")[1];
    ctx.session.lastBotMessageId = null;

    if (startPayload) {
        const _id = startPayload;
        console.log("start payload bor:", _id);

        const user = await UserModel.findOne({ _id });
        ctx.session.lastBotMessageId = null;

        if (!user) {
            return ctx.reply("❌ QR-kod topilmadi yoki yaroqsiz.")
        }

        if (user.userId) {
            return await ctx.reply("Ushbu QR-kod orqali allaqachon ro'yxatdan o'tilgan")
        }
        const existUser = await UserModel.findOne({ userId: ctx.from.id });
        if (existUser) return await ctx.reply("Yangi QR-Kod orqali kirish uchun avval hisobingizdan chiqing!");

        user.userId = ctx.from.id;
        await user.save();

        const data = {
            userId: _id.toString(),
            action: "login",
            meta: "QrCode orqali kirish"
        }
        await HistoryModel.insertOne(data)

        ctx.session.user = user;
        return await ctx.scene.enter(SceneNames.MAIN);
    }
    else {
        console.log("start payload yo'q");

        const user = await UserModel.findOne({ userId: ctx.from.id });

        if (!user) {
            return ctx.reply("❌ QR-kod topilmadi yoki yaroqsiz.")
        }

        ctx.session.user = user;
        return await ctx.scene.enter(SceneNames.MAIN);
    }
}
