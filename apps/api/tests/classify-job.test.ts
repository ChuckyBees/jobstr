import { beforeAll, afterAll, describe, expect, it } from "vitest";
import { buildServer } from "../src/index";

const server = buildServer();

beforeAll(async () => {
  await server.ready();
});

afterAll(async () => {
  await server.close();
});

describe("API routes", () => {
  it("GET /health returns { ok: true }", async () => {
    const res = await server.inject({ method: "GET", url: "/health" });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual({ ok: true });
  });

  it("POST /classify-job accepts valid data", async () => {
    const res = await server.inject({
      method: "POST",
      url: "/classify-job",
      payload: { text: "hello" },
    });
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ isJob: false });
  });

  it("POST /classify-job rejects invalid payloads", async () => {
    const res = await server.inject({
      method: "POST",
      url: "/classify-job",
      payload: {},
    });
    expect(res.statusCode).toBe(400);
  });
});
