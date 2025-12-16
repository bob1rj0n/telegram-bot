import { IsOptional, IsString } from "class-validator"
import { DtoGroup } from "../../constant/dto.group"
import { BaseDto } from "../base.dto"

export class ModeratorDto extends BaseDto {
    @IsString({ groups: [DtoGroup.CREATE, DtoGroup.UPDATE] })
    @IsOptional({ groups: [DtoGroup.CREATE, DtoGroup.UPDATE] })
    name: string

    @IsString({ groups: [DtoGroup.CREATE, DtoGroup.UPDATE, DtoGroup.LOGIN] })
    @IsOptional({ groups: [DtoGroup.CREATE, DtoGroup.UPDATE] })
    username: string

    @IsString({ groups: [DtoGroup.CREATE, DtoGroup.UPDATE, DtoGroup.LOGIN] })
    @IsOptional({ groups: [DtoGroup.CREATE, DtoGroup.UPDATE] })
    password: string
}
