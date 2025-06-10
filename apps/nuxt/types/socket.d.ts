declare global {
    namespace Socket {
        type RoomName = "active-users" | (string & {});

        type toClient = { event: "get-active-users"; data: { count: number } };
        type toClientEvent = toClient["event"];

        type toServer = { event: "message"; data: { foo: string } };
        type toServerEvent = toServer["event"];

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
