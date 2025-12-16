import { IsDateString, IsEnum, IsMongoId, IsOptional } from "class-validator";
import { DtoGroup } from "../constant/dto.group";
import { ObjectId } from "mongoose";

export class BaseDto {
    @IsOptional({ groups: [DtoGroup.UPDATE] })
    @IsMongoId({
        groups: [
            DtoGroup.GET_BY_ID,
            DtoGroup.UPDATE,
            DtoGroup.DELETE,
        ]
    })
    _id: string
}
