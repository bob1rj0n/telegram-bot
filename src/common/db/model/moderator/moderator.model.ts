import { getModelForClass, index, modelOptions, prop } from "@typegoose/typegoose";
import { CollectionNames } from "../../../constant/collections";

@index(
    {
        username: 1
    },
    {
        unique: true,
        background: true,
        name: "username"
    }
)
@modelOptions({ schemaOptions: { collection: CollectionNames.MODERATOR, timestamps: true } })
export class Moderator {
    @prop({ required: true })
    name: string

    @prop({ required: true })
    username: string

    @prop({ required: true })
    password: string

    createdAt: Date
    updatedAt: Date
}

export const ModeratorModel = getModelForClass(Moderator);
