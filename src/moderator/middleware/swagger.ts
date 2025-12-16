import fastifyPlugin from 'fastify-plugin';

async function plugin(fastify) {

    await fastify.register(import('@fastify/swagger'), {
        openapi: {
            info: {
                title: 'QR Check System API',
                description: 'Admin panel va Telegram bot uchun API',
                version: '1.0.0'
            },
            servers: [
                {
                    url: 'http://localhost:3001',
                    description: 'Local server'
                }
            ],
            components: {
                securitySchemes: {
                    BearerAuth: {
                        type: 'http',
                        scheme: 'bearer',
                        bearerFormat: 'JWT'
                    }
                }
            }
        }
    })

    await fastify.register(import('@fastify/swagger-ui'), {
        routePrefix: '/docs',
        uiConfig: {
            docExpansion: 'list',
            deepLinking: false
        }
    })
}

export const swaggerPlugin = fastifyPlugin(plugin);
