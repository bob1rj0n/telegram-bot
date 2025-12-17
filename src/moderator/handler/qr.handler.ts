import { DtoGroup } from "../../common/constant/dto.group";
import { BaseDto } from "../../common/validation/base.dto";
import { validateIt } from "../../common/validation/validate";
import { createQrCodeService } from "../service/qr.service";

export async function createQrCodeHandler(req, reply) {
    const data = await validateIt(req.body, BaseDto, DtoGroup.GET_BY_ID);
    const response = await createQrCodeService(data);
    reply.success(response);
}
