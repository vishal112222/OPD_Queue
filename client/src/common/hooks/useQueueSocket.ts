import { useEffect, useRef, useCallback } from "react";
import { io, Socket } from "socket.io-client";

const SOCKET_URL = "http://localhost:8000";

export interface QueueUpdateEvent {
  doctorId: string;
  currentToken: number;
  nextTokens: number[];
  queueCount: number;
}

export function useQueueSocket(
  doctorId: string | undefined,
  onUpdate: (event: QueueUpdateEvent) => void,
) {
  const socketRef = useRef<Socket | null>(null);
  const onUpdateRef = useRef(onUpdate);
  onUpdateRef.current = onUpdate;

  const connect = useCallback(() => {
    if (socketRef.current?.connected) return;

    const query = doctorId ? { doctorId } : {};
    const socket = io(`${SOCKET_URL}/queue`, {
      transports: ["websocket", "polling"],
      query,
    });

    socket.on("QueueUpdated", (payload: QueueUpdateEvent) => {
      onUpdateRef.current(payload);
    });

    socketRef.current = socket;
  }, [doctorId]);

  useEffect(() => {
    connect();
    return () => {
      socketRef.current?.disconnect();
      socketRef.current = null;
    };
  }, [connect]);

  return { reconnect: connect };
}
