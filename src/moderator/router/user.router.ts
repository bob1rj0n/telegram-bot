import fp from 'fastify-plugin';
import { createUserHandler, deleteUserHandler, getUserByIdHandler, getUsersHandler, updateUserChecksHandler } from '../handler/user.handler';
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
    server.post('/user/:_id/check', {
        preValidation: server.auth,
    }, updateUserChecksHandler)
    server.delete('/user/:_id', {
        preValidation: server.auth,
    }, deleteUserHandler)
}

export const userPlugin = fp(user);
