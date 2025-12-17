import { DtoGroup } from "../../common/constant/dto.group";
import { BaseDto } from "../../common/validation/base.dto";
import { validateIt } from "../../common/validation/validate";
import { getUserHistoryService } from "../service/history.service";

export async function getUserHistoryHandler(req, reply) {
    const data = await validateIt(req.params, BaseDto, DtoGroup.GET_BY_ID);
    const res = await getUserHistoryService(data._id);
    reply.success(res);
}
