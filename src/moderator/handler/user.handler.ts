import { DtoGroup } from "../../common/constant/dto.group";
import { UserDto } from "../../common/validation/dto/user.dto";
import { validateIt } from "../../common/validation/validate";
import { createUserService, deleteUserService, getUserByIdService, getUserService, updateUserChecksService } from "../service/user.service";

export async function createUserHandler(req, reply) {
    const data = await validateIt(req.body, UserDto, DtoGroup.CREATE);
    const res = await createUserService(data);
    reply.success(res);
}

export async function getUsersHandler(req, reply) {
    const users = await getUserService();
    reply.success(users);
}

export async function getUserByIdHandler(req, reply) {
    const data = await validateIt(req.params, UserDto, DtoGroup.GET_BY_ID);
    const user = await getUserByIdService(data._id);
    reply.success(user);
}

export async function updateUserChecksHandler(req, reply) {
    const data = await validateIt(req.params, UserDto, DtoGroup.GET_BY_ID);
    const res = await updateUserChecksService(data._id);
    reply.success(res);
}

export async function deleteUserHandler(req, reply) {
    const data = await validateIt(req.params, UserDto, DtoGroup.DELETE);
    const res = await deleteUserService(data._id);
    reply.success(res);
}

