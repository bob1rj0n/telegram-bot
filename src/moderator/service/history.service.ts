import { HistoryModel } from "../../common/db/model/history/history.model";

export async function createUserHistoryService(data) {
    return await HistoryModel.insertOne(data);
}

export async function getUserHistoryService(userId) {
    return await HistoryModel.find({ userId });
}
