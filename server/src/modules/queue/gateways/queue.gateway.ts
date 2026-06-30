import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from "@nestjs/websockets";
import { Server, Socket } from "socket.io";
import { Logger } from "@nestjs/common";

export interface QueueUpdatePayload {
  currentToken: number;
  nextTokens: number[];
  queueCount: number;
}

@WebSocketGateway({
  namespace: "queue",
  cors: { origin: "*" },
})
export class QueueGateway implements OnGatewayConnection, OnGatewayDisconnect {
  private readonly logger = new Logger(QueueGateway.name);

  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket): void {
    const doctorId = client.handshake.query.doctorId as string;
    if (doctorId) {
      client.join(`doctor:${doctorId}`);
    }
    client.join("display");
    this.logger.debug(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket): void {
    this.logger.debug(`Client disconnected: ${client.id}`);
  }

  broadcastQueueUpdate(doctorId: string, payload: QueueUpdatePayload): void {
    this.server.to(`doctor:${doctorId}`).emit("QueueUpdated", {
      doctorId,
      ...payload,
    });
    this.server.to("display").emit("QueueUpdated", {
      doctorId,
      ...payload,
    });
  }
}
