import Fastify from "fastify";
import rateLimit from "@fastify/rate-limit";
import swagger from "@fastify/swagger";
import { z } from "zod";

export function buildServer() {
  const server = Fastify({ logger: true });

  server.register(rateLimit, { max: 100, timeWindow: "1 minute" });
  server.register(swagger);

  server.get("/health", async () => ({ ok: true }));

  const classifyJobSchema = z.object({ text: z.string() });
  server.post("/classify-job", async (req, reply) => {
    const result = classifyJobSchema.safeParse(req.body);
    if (!result.success) {
      reply.code(400);
      return { error: result.error.flatten() };
    }
    const data = result.data;
    return {
      isJob: false,
      jobJSON: null,
      confidence: 0,
      received: data.text.length,
    };
  });

  return server;
}

if (require.main === module) {
  const server = buildServer();
  server.listen({ port: 3001 }, (err, address) => {
    if (err) {
      server.log.error(err);
      process.exit(1);
    }
    server.log.info(`server listening at ${address}`);
  });
}
