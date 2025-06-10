export default defineNuxtPlugin({
    name: "socket",
    setup() {
        const socket = useWebSocket("http://localhost:3000/_ws", {
            autoClose: true,
            autoConnect: true,
            autoReconnect: true,
        });

        return {
            provide: {
                socket,
            },
        };
    },
});
