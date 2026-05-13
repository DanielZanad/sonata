import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";

export const healthRoute: FastifyPluginAsyncZod = async (app) => {
    app.get("/health", async (req, res) => {
        return { status: "ok" }
    })
}