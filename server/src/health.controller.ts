import { Controller, Get, ServiceUnavailableException } from "@nestjs/common";
import { InjectConnection } from "@nestjs/mongoose";
import type { Connection } from "mongoose";

@Controller("health")
export class HealthController {
  constructor(@InjectConnection() private readonly connection: Connection) {}

  @Get()
  check() {
    const database = this.connection.readyState === 1 ? "connected" : "disconnected";
    if (database !== "connected") {
      throw new ServiceUnavailableException({ status: "error", database });
    }
    return { status: "ok", database, timestamp: new Date().toISOString() };
  }
}
