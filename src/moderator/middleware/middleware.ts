import fastifyJwt from "@fastify/jwt";
import { ENV } from "../../common/config/config";
import fastifyPlugin from "fastify-plugin";
import { ModeratorModel } from "../../common/db/model/moderator/moderator.model";
import { BaseResponse } from "../../common/error/base.response";


export async function jwtSign(req, params) {
    return req.server.jwt.sign(params);
}


async function plugin(server, opt) {
    server.register(fastifyJwt, { secret: ENV.TOKEN_KEY });

    server.decorate("auth", async (req, reply) => {
        try {
            const payload = await req.jwtVerify()
            const { username } = payload;
            const moderator = await ModeratorModel.findOne({ username });
            if (!moderator) throw BaseResponse.NotFound(username);

            req.moderator = moderator;
        }
        catch (e) {
            return reply.status(401).send({
                ...e,
                errorCode: 401,
                code: 401,
                message: "Unauthorized"
            })
        }
    })
}

export const authPlugin = fastifyPlugin(plugin);
