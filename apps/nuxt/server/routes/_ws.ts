export default defineWebSocketHandler({
    open(peer) {
        const wrapperPeer = new PeerWrapper(peer);
        wrapperPeer.join("active-users");
    },
    async message(_peer, message) {
        const peer = new PeerWrapper(_peer);

        await peer
            .on("user-logged", (data) => UserLoggedHandler({ data, peer }))
            .on("heartbeat:ping", (data) =>
                HeartbeatPingHandler({ data, peer }),
            )
            .handler(message.toString());
    },
    async close(peer) {
        await useDrizzle()
            .delete(tables.socketUsers)
            .where(eq(tables.socketUsers.socketId, peer.id));
    },
});
