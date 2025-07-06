interface Args<T extends Socket.WSPeer> {
    peer: PeerWrapper<T>;
    data: Socket.toServerEventDataMap["user-logged"];
}

export async function UserLoggedHandler<T extends Socket.WSPeer>({
    data,
    peer,
}: Args<T>) {
    await useDrizzle()
        .insert(tables.socketUsers)
        .values({ socketId: peer.id, userId: data.userId })
        .onConflictDoUpdate({
            target: [tables.socketUsers.socketId, tables.socketUsers.userId],
            set: {
                connectedAt: new Date(),
            },
        });
}
