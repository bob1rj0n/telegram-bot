import fp from 'fastify-plugin';
import { createModeratorHandler, getModeratorByIdHandler, getModeratorsHandler, loginModeratorHandler } from '../handler/moderator.handler';
import { getModeratorByIdScheme, getModeratorsScheme, loginSchema } from '../swagger/moderator.swagger';

export async function moderator(server, opt) {
    // server.post('/moderator/create', createModeratorHandler);
    server.post('/moderator/login', { schema: loginSchema }, loginModeratorHandler);
    server.get('/moderators', {
        preValidation: server.auth,
        schema: getModeratorsScheme
    }, getModeratorsHandler);
    server.get('/moderator/:_id', {
        preValidation: server.auth,
        schema: getModeratorByIdScheme
    }, getModeratorByIdHandler);
}

export const moderatorPlugin = fp(moderator);
