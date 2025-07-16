import type { InferSelectModel } from "drizzle-orm";

declare global {
    namespace Socket {
        type WSPeer = NonNullable<
            Parameters<typeof defineWebSocketHandler>[0]["open"]
        > extends (peer: infer P) => unknown
            ? P
            : never;

        type RoomName = "active-users" | (string & {});

        type toClient =
            | { event: "get-active-users"; data: { count: number } }
            | { event: "heartbeat:pong" };
        type toClientEvent = toClient["event"];

        type toServer =
            | {
                  event: "user-logged";
                  data: { userId: InferSelectModel<typeof tables.users>["id"] };
              }
            | {
                  event: "heartbeat:ping";
                  data: { userId: InferSelectModel<typeof tables.users>["id"] };
              };

        type toServerEvent = toServer["event"];

        type toClientEventDataMap = {
            [E in Socket.toClientEvent]: Extract<
                Socket.toClient,
                { event: E }
            >["data"];
        };

        type toServerEventDataMap = {
            [E in Socket.toServerEvent]: Extract<
                Socket.toServer,
                { event: E }
            >["data"];
        };

        type ExtractData<Event, Source> = Extract<
            Source,
            { event: Event }
        > extends {
            data: infer D;
        }
            ? D
            : never;
    }
}

export {};
