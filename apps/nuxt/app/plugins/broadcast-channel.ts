export default defineNuxtPlugin({
    name: "broadcast-channel",
    setup(_nuxtApp) {
        const channel = new BroadcastChannel("app-sync");
        const listeners = useState(
            () =>
                new Map<
                    Broadcast.ChannelMessageType,
                    Map<string, (messageEvent: MessageEvent) => void>
                >(),
        );

        function notify<E extends Broadcast.ChannelMessageType>(
            message: Extract<Broadcast.ChannelMessage, { event: E }>,
        ) {
            channel.postMessage(message);
        }

        function on<E extends Broadcast.ChannelMessageType>(
            event: E,
            callback: (data: Broadcast.ChannelMessageDataType<E>) => void,
            options: Partial<Broadcast.Options.On> = { autoCleanup: true },
        ) {
            const key = useId();

            function listener(messageEvent: MessageEvent) {
                const payload = messageEvent.data as Broadcast.ChannelMessage;

                if (payload.event === event) {
                    const data = "data" in payload ? payload.data : undefined;
                    callback(data as Broadcast.ChannelMessageDataType<E>);
                }
            }

            if (!listeners.value.has(event)) {
                listeners.value.set(
                    event,
                    new Map<string, (messageEvent: MessageEvent) => void>(),
                );
            }

            listeners.value.get(event)!.set(key, listener);
            channel.addEventListener("message", listener);

            if (options.autoCleanup && getCurrentInstance()) {
                onUnmounted(() => {
                    off(event, { key });
                });
            }

            return { key };
        }

        function off<E extends Broadcast.ChannelMessageType>(
            event: E,
            { key }: { key: string },
        ) {
            const eventListeners = listeners.value.get(event);

            if (!eventListeners)
                return;

            if (!eventListeners.has(key))
                return;

            const listener = eventListeners.get(key);
            if (listener) {
                channel.removeEventListener("message", listener);
            }

            eventListeners.delete(key);

            if (eventListeners.size === 0)
                listeners.value.delete(event);
        }

        return {
            provide: {
                broadcast: {
                    channel,
                    notify,
                    on,
                    off,
                },
            },
        };
    },
});
