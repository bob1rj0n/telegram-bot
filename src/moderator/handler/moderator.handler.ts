import { DtoGroup } from "../../common/constant/dto.group";
import { ModeratorDto } from "../../common/validation/dto/moderator.dto";
import { validateIt } from "../../common/validation/validate";
import { jwtSign } from "../middleware/middleware";
import { createModeratorService, getModeratorByIdService, getModeratorService, loginModeratorService } from "../service/moderator.service";

export async function createModeratorHandler(req, reply) {
    const data = await validateIt(req.body, ModeratorDto, DtoGroup.CREATE);
    const res = await createModeratorService(data);
    reply.success(res);
}

export async function getModeratorsHandler(req, reply) {
    const moderators = await getModeratorService();
    reply.success(moderators);
}

export async function getModeratorByIdHandler(req, reply) {
    const data = await validateIt(req.params, ModeratorDto, DtoGroup.GET_BY_ID);
    const moderator = await getModeratorByIdService(data._id);
    reply.success(moderator);
}

export async function loginModeratorHandler(req, reply) {
    const data = await validateIt(req.body, ModeratorDto, DtoGroup.LOGIN);
    const moderator = await loginModeratorService(data);
    console.log("moderator", moderator);
    const token = await jwtSign(req, { username: moderator.username });
    console.log("token", token);
    reply.success({ moderator, token });
}
