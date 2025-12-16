import fp from 'fastify-plugin';
import { createUserHandler, getUserByIdHandler, getUsersHandler } from '../handler/user.handler';
import { createUserSchema, getUserByIdSchema, getUsersSchema } from '../swagger/moderator.swagger';

export async function user(server, opt) {
    server.post('/user/create', {
        preValidation: server.auth,
        schema: createUserSchema
    }, createUserHandler);
    server.get('/users', {
        preValidation: server.auth,
        schema: getUsersSchema
    }, getUsersHandler);
    server.get('/user/:_id', {
        preValidation: server.auth,
        schema: getUserByIdSchema
    }, getUserByIdHandler);
}

export const userPlugin = fp(user);
