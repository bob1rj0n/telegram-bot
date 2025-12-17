import path from "path";
import { UserModel } from "../../common/db/model/user/user.model";
import { BaseResponse } from "../../common/error/base.response";
import fs from "fs";
import QRCode from "qrcode";
import { userBot } from "../../bot/bot.plugin";
import { HistoryModel } from "../../common/db/model/history/history.model";
import { Types } from "mongoose";

export async function createUserService(data) {
    try {
        const newUser = await UserModel.insertOne(data);
        const qrDir = path.resolve('uploads')

        await fs.mkdir(qrDir, (err) => { console.log(err) });

        const fileName = `/${newUser._id}.png`
        const filePath = path.join(qrDir, fileName)

        const telegramLink = `https://t.me/MyAdminBTBot?start=${newUser._id}`

        await QRCode.toFile(filePath, telegramLink, {
            width: 300,
            margin: 2
        })
        return newUser._id;
    } catch (error) {
        throw error;
    }
}

export async function getUserService(query = {}) {
    const Users = await UserModel.find(query);
    return Users;
}

export async function getUserByIdService(_id) {
    const user = await UserModel.findById(_id);
    if (!user) throw BaseResponse.NotFound(_id);
    return user;
}

export async function updateUserChecksService(_id) {
    const user = await UserModel.findOne({ _id });
    user.checks += 1;
    const data = {
        userId: (user._id.toString()),
        action: "+1 check"
    }
    await HistoryModel.insertOne(data);
    await user.save();
    if (user.userId) {
        const caption = `🎉 Tabriklaymiz!
Sizga yangi chek qo‘shildi.

🧾 Jami cheklar: ${user.checks} ta
`;
        await userBot.telegram.sendMessage(user.userId, caption);
    }
    return true;
}

export async function deleteUserService(_id) {
    await UserModel.deleteOne({ _id });
    return true;
}