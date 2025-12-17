import { Markup, Scenes } from "telegraf";
import { MyContext } from "../../bot.plugin";
import { SceneNames } from "../../../common/constant/scene.names";
import { UserModel } from "../../../common/db/model/user/user.model";

export const editProfileScene = new Scenes.BaseScene<MyContext>(SceneNames.EDIT_PROFILE);

editProfileScene.enter(async (ctx) => {
    let Buttons = [];
    Buttons.push([Markup.button.callback("👤 Ismni o'zgartirish", "edit_name")])
    Buttons.push([Markup.button.callback("📞 Nomerni o'zgartirsh", "edit_phone")])
    Buttons.push([Markup.button.callback("🏪 Shaxobchani o'zgartirsh", "edit_branch")])
    Buttons.push([Markup.button.callback("⬅️ Orqaga", "back_to_main")]);


    await ctx.editMessageReplyMarkup({ inline_keyboard: Buttons });
})

editProfileScene.action("back_to_main", async (ctx) => {
    await ctx.scene.enter(SceneNames.MAIN);
})

editProfileScene.action(/edit_(.+)/, async (ctx) => {
    const data = ctx.match[1];

    if (data == "name") {
        ctx.session.edituser = "name";
        await ctx.editMessageText("Marhamat ismingizni yuboring!");
        return
    }
    else if (data == "phone") {
        ctx.session.edituser = "phone";
        await ctx.editMessageText("Marhamat telefon raqamingizni yuboring!");
        return
    }
    else {
        ctx.session.edituser = "branch";
        await ctx.editMessageText("Iltimos shaxobcha nomini yuboring!");
        return
    }
})

editProfileScene.on('text', async (ctx) => {
    const data = ctx.message.text;
    const user = await UserModel.findOne({ userId: ctx.from.id });

    user[ctx.session.edituser] = data;

    await user.save()

    ctx.session.user = user;
    ctx.session.lastBotMessageId = null;
    await ctx.scene.enter(SceneNames.MAIN);
})
