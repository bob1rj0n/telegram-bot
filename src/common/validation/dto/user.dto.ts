import { IsOptional, IsPhoneNumber, IsString } from "class-validator";
import { BaseDto } from "../base.dto";
import { DtoGroup } from "../../constant/dto.group";
import { Transform } from "class-transformer";

export class UserDto extends BaseDto {
    userId: number

    @IsString({ groups: [DtoGroup.CREATE, DtoGroup.UPDATE] })
    @IsOptional({ groups: [DtoGroup.UPDATE] })
    name: string

    @Transform(({ value }) => value ? '+' + value.replace(/[^0-9]/g, '') : value)
    @IsPhoneNumber(null, { groups: [DtoGroup.CREATE, DtoGroup.UPDATE, DtoGroup.LOGIN, DtoGroup.CREATE_ORGANIZATION] })
    @IsOptional({ groups: [DtoGroup.UPDATE] })
    phone: string

    @IsString({ groups: [DtoGroup.CREATE, DtoGroup.UPDATE] })
    @IsOptional({ groups: [DtoGroup.UPDATE] })
    branch: string

    checks: number
}
