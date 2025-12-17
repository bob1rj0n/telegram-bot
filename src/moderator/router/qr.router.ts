import fp from 'fastify-plugin';
import { createQrCodeHandler } from '../handler/qr.handler';
import { createQrCodeSchema, qrDownloadSchema } from '../swagger/moderator.swagger';
import path from 'path';
import fs from "fs";
import { BaseResponse } from '../../common/error/base.response';

export async function qrcode(server, opt) {
    server.post('/qrcode/create', {
        preValidation: server.auth,
        schema: createQrCodeSchema
    }, createQrCodeHandler);

    server.get('/admin/users/:id/qr', {
        // preHandler: [server.auth],
        schema: qrDownloadSchema
    }, async (req, reply) => {

        const filePath = path.resolve(
            `/${req.params.id}.png`
        )

        // mavjudligini tekshirish
        await fs.access(`uploads${filePath}`, async (err) => {
            if (err) {
                console.log("errrr", err);
                // reply.type(String)
                // return await reply.code(404).send({ error: "File not found" });
            }
            // console.log(err);
        });

        reply.type('image/png');
        return reply.sendFile(filePath);


        // try {
        //     // 1️⃣ File mavjudligini tekshir
        //     await fs.access(`uploads${filePath}`, (err) => {
        //         if (err) {
        //             console.log("file mavjudligi:", err);
        //             throw new Error("File not found")
        //         }
        //     })

        //     // 2️⃣ File o‘qi
        //     const buffer = await fs.readFile(`uploads${filePath}`, (err, data) => {
        //         if (err) {
        //             console.log("file oqi:", err);
        //             throw new Error()
        //         }
        //         return data;
        //     })
        //     console.log("buffer", buffer);

        //     reply.type('image/png')
        //     return reply.send(buffer)

        // } catch (err) {
        //     return reply.code(404).send({
        //         error: 'QR_NOT_FOUND'
        //     })
        // }
    })
}

export const qrcodePlugin = fp(qrcode);
