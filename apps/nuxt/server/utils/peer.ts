type WSPeer = NonNullable<
    Parameters<typeof defineWebSocketHandler>[0]["open"]
> extends (peer: infer P) => unknown
    ? P
    : never;

export class PeerWrapper<T extends WSPeer> {
    #peer: T;

    constructor(peer: T) {
        this.#peer = peer;
    }

    send<Event extends Socket.toClientEvent>(
        event: Event,
        data: Socket.toClientEventDataMap[Event],
    ) {
        this.#peer.send(
            JSON.stringify({
                event,
                data,
            } as Socket.toClient),
        );

        return this;
    }

    publish<Event extends Socket.toClientEvent>(
        room: Socket.RoomName,
        event: Event,
        data: Socket.toClientEventDataMap[Event],
    ) {
        this.#peer.publish(
            room,
            JSON.stringify({ event, data } as Socket.toClient),
        );

        return this;
    }

    join<R extends Socket.RoomName>(room: R) {
        this.#peer.subscribe(room);

        return this;
    }

    leave<R extends Socket.RoomName>(room: R) {
        this.#peer.unsubscribe(room);

        return this;
    }

    close() {
        this.#peer.close();
    }
}
