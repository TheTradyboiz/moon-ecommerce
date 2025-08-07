type MessageHandler<T = unknown> = (data: T) => void | Promise<void>;

export class PeerWrapper<T extends Socket.WSPeer> {
    #peer: T;
    #handlers: Map<
        string,
        MessageHandler<
            Socket.toServerEventDataMap[keyof Socket.toServerEventDataMap]
        >
    >;

    id: string;

    constructor(peer: T) {
        this.#peer = peer;
        this.#handlers = new Map<string, MessageHandler>();
        this.id = this.#peer.id;
    }

    on<Event extends Socket.toServerEvent>(
        event: Event,
        handler: MessageHandler<Socket.toServerEventDataMap[Event]>,
    ) {
        this.#handlers.set(event, handler);
        return this;
    }

    async handler(message: string) {
        const parsedMessage = JSON.parse(message) as Socket.toServer;
        const handler = this.#handlers.get(parsedMessage.event);

        if (!handler)
            return;

        await handler(parsedMessage.data);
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
