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

    send<
        E extends Socket.toClientEvent,
        D extends Socket.ExtractData<E, Socket.toClient>,
    >(event: E, data: D) {
        this.#peer.send(
            JSON.stringify({
                event,
                data,
            } as Socket.toClient),
        );

        return this;
    }

    publish<
        N extends Socket.RoomName,
        E extends Socket.toClientEvent,
        D extends Socket.ExtractData<E, Socket.toClient>,
    >(room: N, event: E, data: D) {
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
