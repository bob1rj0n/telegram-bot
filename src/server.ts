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

const server = fastify();

server.register(fastifyCors);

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
