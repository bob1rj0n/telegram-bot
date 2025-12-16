import { UserModel } from "../../common/db/model/user/user.model";
import { BaseResponse } from "../../common/error/base.response";

export async function createUserService(data) {
    try {
        const newUser = await UserModel.insertOne(data);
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
