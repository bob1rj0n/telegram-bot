import { getModelForClass, modelOptions, prop } from "@typegoose/typegoose"
import { ObjectId, Types } from "mongoose"
import { CollectionNames } from "../../../constant/collections"

@modelOptions({ schemaOptions: { collection: CollectionNames.HISTORY, timestamps: true } })
export class History {
    @prop({ type: Types.ObjectId, required: true })
    userId: string

    @prop({ required: true })
    action: string

    @prop({ default: null })
    meta?: string

    createdAt: Date
    updatedAt: Date
}
export const HistoryModel = getModelForClass(History);
