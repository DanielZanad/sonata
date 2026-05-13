import { fastify } from "fastify"
import { serializerCompiler, validatorCompiler, jsonSchemaTransform, type ZodTypeProvider } from "fastify-type-provider-zod"
import { fastifySwagger } from "@fastify/swagger"
import { fastifyCors } from "@fastify/cors"
import ScalarApiReference from "@scalar/fastify-api-reference"
import { env } from "./env"
import { healthRoute } from "./infra/http/health"

const app = fastify().withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

app.register(fastifyCors, {
    origin: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    credentials: true,
});

app.register(fastifySwagger, {
    openapi: {
        info: {
            title: "Sonata",
            description: "Sonata API",
            version: "1.0.0"
        }
    }
})

app.register(ScalarApiReference, {
    routePrefix: "/docs"
})

app.register(healthRoute);

app.listen({
    port: env.PORT
    , host: "0.0.0.0"
}).then(() => {
    console.log("HTTP Server Running at http://localhost:3333")
    console.log("Docs Running at http://localhost:3333/docs")
})