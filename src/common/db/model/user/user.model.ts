import { getModelForClass, index, modelOptions, prop } from "@typegoose/typegoose";
import { CollectionNames } from "../../../constant/collections";

@index(
    {
        phone: 1
    },
    {
        unique: true,
        background: true,
        name: "phone"
    }
)
@modelOptions({ schemaOptions: { collection: CollectionNames.USER, timestamps: true } })
export class User {
    @prop({ default: null })
    userId: number

    @prop({ required: true })
    name: string

    @prop({ required: true })
    phone: string

    @prop({ required: true })
    branch: string

    @prop({ default: 0 })
    checks: number
}

export const UserModel = getModelForClass(User);
