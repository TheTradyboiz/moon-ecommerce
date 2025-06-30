export async function UserLoggedHandler<T extends Socket.WSPeer>(
    data: Socket.toServerEventDataMap["user-logged"],
    peer: PeerWrapper<T>,
) {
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
