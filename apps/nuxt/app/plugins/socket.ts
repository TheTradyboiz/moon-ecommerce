export default defineNuxtPlugin({
    name: "socket",
    setup() {
        const socket = useWebSocket("http://localhost:3000/_ws", {
            autoClose: true,
            autoConnect: true,
            autoReconnect: true,
        });

        function send<Event extends Socket.toServerEvent>(
            event: Event,
            data: Socket.toServerEventDataMap[Event],
        ) {
            socket.send(JSON.stringify({ event, data } as Socket.toServer));
        }

        function on<TargetEvent extends Socket.toClientEvent>(
            targetEvent: TargetEvent,
            cb: (data: Socket.toClientEventDataMap[TargetEvent]) => void,
        ) {
            const stopWatcher = watch(
                () => socket.data,
                () => {
                    if (!socket.data.value)
                        return;

                    const parsedMessage = JSON.parse(
                        socket.data.value,
                    ) as Socket.toClient;

                    if (
                        parsedMessage.event === targetEvent
                        && "data" in parsedMessage
                    ) {
                        cb(parsedMessage.data);
                    }
                },
                { immediate: true },
            );

            if (getCurrentInstance()) {
                onUnmounted(() => {
                    stopWatcher();
                });
            }
        }

        return {
            provide: {
                socket: {
                    status: socket.status,
                    send,
                    on,
                },
            },
        };
    },
});
