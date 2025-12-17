import { Markup, Scenes } from "telegraf";
import { MyContext } from "../../bot.plugin";
import { SceneNames } from "../../../common/constant/scene.names";
import { HistoryModel } from "../../../common/db/model/history/history.model";

export const historyScene = new Scenes.BaseScene<MyContext>(SceneNames.HISTORY_SCENE);

historyScene.enter(async (ctx) => {
    let Buttons = [];
    Buttons.push([Markup.button.callback("⬅️ Orqaga", "back_to_main")]);


    const history = await HistoryModel.find({ userId: ctx.session.user._id }, {}, { sort: { createdAt: -1 } });
    let caption = `Foydalanuvchi tarixi:

${history.map((h, i) => { return `${i + 1}. [${h.action}] ${h.createdAt.toLocaleString().slice(0, 16).replace("T", " ")}` }).join('\n')}
`
    await ctx.telegram.editMessageText(ctx.from.id, ctx.session.lastBotMessageId, undefined, caption, { reply_markup: { inline_keyboard: Buttons } });
})

historyScene.action("back_to_main", async (ctx) => {
    await ctx.scene.enter(SceneNames.MAIN);
})
