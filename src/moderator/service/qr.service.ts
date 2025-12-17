import path from "path"
import fs from "fs";
import QRCode from "qrcode";

export async function createQrCodeService(data) {
    const qrDir = path.resolve('uploads')

    await fs.mkdir(qrDir, (err) => { console.log(err) });

    const fileName = `/${data._id}.png`
    const filePath = path.join(qrDir, fileName)

    const telegramLink = `https://t.me/MyAdminBTBot?start=${data._id}`

    await QRCode.toFile(filePath, telegramLink, {
        width: 300,
        margin: 2
    })

    return {
        fileName,
        filePath,
        telegramLink
    }
}
