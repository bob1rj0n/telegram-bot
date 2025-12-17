import fastify from "fastify";
import { ENV } from "./common/config/config";
import { connectDB } from "./common/db/connection/connection";
import { authPlugin } from "./moderator/middleware/middleware";
import { moderatorPlugin } from "./moderator/router/moderator.router";
import { swaggerPlugin } from "./moderator/middleware/swagger";
import fastifyCors from "@fastify/cors";
import bcrypt from "bcrypt";
import { ModeratorModel } from "./common/db/model/moderator/moderator.model";
import { replyPlugin } from "./common/decorator/reply";
import { userPlugin } from "./moderator/router/user.router";
import { qrcodePlugin } from "./moderator/router/qr.router";
import path from 'path'
import { userBotPlugin } from "./bot/bot.plugin";
import { historyPlugin } from "./moderator/router/history.router";

const server = fastify();

server.register(fastifyCors, {
    origin: "http://localhost:8080", // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], // ruxsat beriladigan metodlar
    credentials: true // agar cookie / JWT kerak bo‘lsa
});

server.register(import('@fastify/static'), {
    root: path.resolve('uploads'),
    prefix: '/'
})

server.get('/', async (req, reply) => {
    const staticModerator = {
        name: "Admin",
        username: "bosadmin",
        password: "admin1234"
    }
    staticModerator.password = await bcrypt.hash(staticModerator.password, 10);

    const mod = await ModeratorModel.findOne({ username: staticModerator.username });
    if (!mod) await ModeratorModel.create(staticModerator);

    await reply.send({ message: "ok" })
})

server.register(replyPlugin);
server.register(authPlugin);
server.register(swaggerPlugin);
server.register(moderatorPlugin);
server.register(userPlugin);
server.register(qrcodePlugin);
server.register(userBotPlugin);
server.register(historyPlugin);

async function start() {
    try {

        await connectDB();


        await server.listen({ port: ENV.PORT, host: ENV.HOST })
        console.log(`Server running... URL: http://${ENV.HOST}:${ENV.PORT}`);
    } catch (error) {
        console.log("Server running error:", error);
    }
}

start();
