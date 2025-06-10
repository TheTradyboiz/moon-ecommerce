declare global {
    namespace Socket {
        type RoomName = "active-users" | (string & {});

        type toClient = { event: "get-active-users"; data: { count: number } };
        type toClientEvent = toClient["event"];

        type toServer = { event: "message"; data: { foo: string } };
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
