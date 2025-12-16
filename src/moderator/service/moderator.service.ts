import { ModeratorModel } from "../../common/db/model/moderator/moderator.model";
import { BaseResponse } from "../../common/error/base.response";
import bcrypt from "bcrypt";

export async function createModeratorService(data) {
    try {
        data.password = await bcrypt.hash(data.password, 10);
        const newModerator = (await ModeratorModel.create(data)).shift();
        return newModerator._id;
    } catch (error) {
        throw error;
    }
}

export async function getModeratorService(query = {}) {
    const moderators = await ModeratorModel.find(query);
    return moderators;
}

export async function getModeratorByIdService(_id) {
    return await ModeratorModel.findById(_id);
}

export async function loginModeratorService(data) {
    const moderator = await ModeratorModel.findOne({ username: data.username });
    if (!moderator) throw BaseResponse.NotFound(data.username);

    const isValid = await bcrypt.compare(data.password, moderator.password);
    if (!isValid) throw BaseResponse.InvalidPassword(data.password);

    return moderator;
}
