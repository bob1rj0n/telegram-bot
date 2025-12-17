import fp from 'fastify-plugin';
import { getUserHistoryHandler } from '../handler/history.handler';

export async function history(server, opt) {
    server.get('/user/:_id/history', getUserHistoryHandler);
}

export const historyPlugin = fp(history);
