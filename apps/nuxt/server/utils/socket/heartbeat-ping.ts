interface Args<T extends Socket.WSPeer> {
    peer: PeerWrapper<T>;
    data: Socket.toServerEventDataMap["heartbeat:ping"];
}

export async function HeartbeatPingHandler<T extends Socket.WSPeer>({
    peer,
    data,
}: Args<T>) {
    await useDrizzle()
        .insert(tables.socketUsers)
        .values({ socketId: peer.id, userId: data.userId })
        .onConflictDoUpdate({
            target: [tables.socketUsers.socketId, tables.socketUsers.userId],
            set: {
                lastActive: new Date(),
            },
        });

    peer.send("heartbeat:pong", {});
}
