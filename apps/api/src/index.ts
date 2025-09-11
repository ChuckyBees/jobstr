import Fastify from "fastify";
import rateLimit from "@fastify/rate-limit";
import swagger from "@fastify/swagger";
import { z } from "zod";

const classifyJobSchema = z.object({ text: z.string() });

export function buildServer() {
  const server = Fastify({ logger: true });

  server.register(rateLimit, { max: 100, timeWindow: "1 minute" });
  server.register(swagger);

  server.get("/health", async () => ({ ok: true }));

  server.post("/classify-job", async (req, reply) => {
    const parsed = classifyJobSchema.safeParse(req.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: parsed.error.flatten() });
    }

    const { text } = parsed.data;
    return {
      isJob: false,
      jobJSON: null,
      confidence: 0,
      received: text.length,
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
