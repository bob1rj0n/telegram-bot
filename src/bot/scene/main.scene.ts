import { Markup, Scenes } from "telegraf";
import { MyContext } from "../bot.plugin";
import { SceneNames } from "../../common/constant/scene.names";
import { UserModel } from "../../common/db/model/user/user.model";
import { HistoryModel } from "../../common/db/model/history/history.model";

export const mainScene = new Scenes.BaseScene<MyContext>(SceneNames.MAIN);

mainScene.enter(async (ctx) => {
    const user = ctx.session.user;

    const message = `━━━━━━━━━━━━━━━━━━━
👤 Ism: ${user.name}
📞 Tel: ${user.phone}
🏪 Shaxobcha: ${user.branch}
🧾 Jami cheklar: ${user.checks}
━━━━━━━━━━━━━━━━━━━`;
    let Buttons = [];
    Buttons.push([Markup.button.callback("🔍 Tarixni ko'rish", "view_history")])
    Buttons.push([Markup.button.callback("📝 Profilni tahrirlash", "edit_profile")])
    Buttons.push([Markup.button.callback("🚪 Chiqish", "logout")])


    if (!ctx.session.lastBotMessageId) {
        const { message_id } = await ctx.replyWithHTML(message, Markup.inlineKeyboard(Buttons));
        ctx.session.lastBotMessageId = message_id;
    }
    else {
        await ctx.telegram.editMessageText(
            ctx.from.id,
            ctx.session.lastBotMessageId,
            undefined,
            message,
            { reply_markup: { inline_keyboard: (Buttons) }, parse_mode: "HTML" }
        );
    }
});

mainScene.action("edit_profile", async (ctx) => {
    await ctx.scene.enter(SceneNames.EDIT_PROFILE);
})

mainScene.action("logout", async (ctx) => {
    let Buttons = [
        [Markup.button.callback("✅ Ha, tasdiqlayman", "out_confirm")],
        [Markup.button.callback("❌ Bekor qilish", "out_cancel")]
    ];
    let caption = `Hisobingizdan chiqmoqchimisiz?\n\nTasdiqlang!`;

    await ctx.editMessageText(caption, { reply_markup: { inline_keyboard: Buttons } });
})

mainScene.action(/out_(.+)/, async (ctx) => {
    const data = ctx.match[1];

    if (data == "cancel") {
        return await ctx.scene.reenter();
    }

    await UserModel.updateOne({ userId: ctx.from.id }, { userId: null });
    const cData = {
        userId: ctx.session.user._id,
        action: "logout"
    }
    await HistoryModel.insertOne(cData);
    await ctx.editMessageText(`Hisobdan muvaffaqiyatli chiqildi! \nQayta kirish uchun "QrCode"dan foydalaning!`);
    return;
})

mainScene.action("view_history", async (ctx) => {
    await ctx.scene.enter(SceneNames.HISTORY_SCENE);
})
