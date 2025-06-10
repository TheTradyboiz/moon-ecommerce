export default defineWebSocketHandler({
    open(peer) {
        const wrapperPeer = new PeerWrapper(peer);
        wrapperPeer.join("active-users");
    },
});
