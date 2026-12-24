import { NestFactory } from "@nestjs/core";
import type { IncomingMessage, ServerResponse } from "http";
import { AppModule } from "./app.module";
import { HttpExceptionFilter } from './common/http-exception.filter';

type RequestHandler = (req: IncomingMessage, res: ServerResponse) => void;

let cachedHandler: Promise<RequestHandler> | null = null;

async function createNestApp() {
  const nestApp = await NestFactory.create(AppModule, { abortOnError: false });
  nestApp.enableCors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  });
  nestApp.useGlobalFilters(new HttpExceptionFilter());
  return nestApp;
}

async function getHandler(): Promise<RequestHandler> {
  if (!cachedHandler) {
    cachedHandler = (async () => {
      const nestApp = await createNestApp();
      await nestApp.init();
      return nestApp.getHttpAdapter().getInstance() as RequestHandler;
    })();
  }
  return cachedHandler;
}

export async function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    const requestHandler = await getHandler();
    return requestHandler(req, res);
  } catch (error) {
    cachedHandler = null;
    console.error("Server cold start failed", error instanceof Error ? error.message : error);
    if (!res.headersSent) {
      res.statusCode = 503;
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ statusCode: 503, error: "Service Unavailable", message: "Server is temporarily unavailable. Please retry." }));
    }
  }
}

export const app = handler;
export default handler;

async function bootstrap() {
  const nestApp = await createNestApp();
  const port = process.env.PORT || 3000;
  await nestApp.listen(port);
  console.log("Server running on port " + port);
}

if (!process.env.VERCEL && require.main === module) {
  void bootstrap();
}
