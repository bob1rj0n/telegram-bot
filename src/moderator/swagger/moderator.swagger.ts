export const loginSchema = {
    tags: ['Auth'],
    body: {
        type: 'object',
        required: ['username', 'password'],
        properties: {
            username: { type: 'string' },
            password: { type: 'string' }
        }
    },
    response: {
        200: {
            type: 'object',
            properties: {
                code: { type: "number" },
                message: { type: "string" },
                data: {
                    properties: {
                        moderator: {
                            properties: {
                                _id: { type: "string" },
                                name: { type: "string" },
                                username: { type: "string" },
                                password: { type: "string" },
                            }
                        },
                        token: { type: 'string' }
                    }
                },
                success: { type: "boolean" },
                statusCode: { type: "number" },
                time: { type: "string" }
            }
        }
    }
}

export const getModeratorsScheme = {
    tags: ["Moderators"],
    security: [
        { BearerAuth: [] }
    ]
}
export const getModeratorByIdScheme = {
    tags: ["Moderators"],
    security: [
        { BearerAuth: [] }
    ]
}


// users
export const createUserSchema = {
    tags: ['Users'],
    security: [
        { BearerAuth: [] }
    ],
    body: {
        type: 'object',
        required: ['name', 'phone', 'branch'],
        properties: {
            name: { type: 'string' },
            phone: { type: 'string' },
            branch: { type: 'string' }
        }
    },
    response: {
        201: {
            type: 'object',
            properties: {
                id: { type: 'string' },
                name: { type: 'string' }
            }
        }
    }
}

export const getUsersSchema = {
    tags: ["Users"],
    security: [
        { BearerAuth: [] }
    ]
}

export const getUserByIdSchema = {
    tags: ["Users"],
    security: [
        { BearerAuth: [] }
    ]
}


// qrcode
export const createQrCodeSchema = {
    tags: ["QrCode"],
    security: [
        { BearerAuth: [] }
    ],
    body: {
        type: 'object',
        required: ['_id'],
        properties: {
            _id: { type: 'string' },
        }
    },
}
export const qrDownloadSchema = {
    tags: ['QrCode'],
    security: [{ BearerAuth: [] }],
    params: {
        type: 'object',
        required: ['id'],
        properties: {
            id: { type: 'string' }
        }
    },
    // response: {
    //     200: {
    //         description: 'QR image',
    //         content: {
    //             'image/png': {
    //                 schema: {
    //                     type: 'string',
    //                     format: 'binary'
    //                 }
    //             }
    //         }
    //     },
    //     404: {
    //         type: 'object',
    //         properties: {
    //             error: { type: 'string' }
    //         }
    //     }
    // }
    // response: {
    //     200: {
    //         description: 'QR code image',
    //         type: 'string',
    //         format: 'binary',
    //         content: {
    //             'image/png': {
    //                 schema: {
    //                     type: 'string',
    //                     format: 'binary'
    //                 }
    //             }
    //         }
    //     }
    // }
}
