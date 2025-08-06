import type { WatchStopHandle } from "vue";

const PING_INTERVAL = 30000;

export default function () {
    const { $socket } = useNuxtApp();
    const watcher = useState<WatchStopHandle | undefined>(
        "use-socket-id:watcher",
    );

    const pingInterval = useState<NodeJS.Timeout>(
        "use-socket-id:ping-interval",
    );

    async function init() {
        const { data: session } = await useAuthClient().useSession(useFetch);

        function action() {
            if (!session.value) return;

            $socket.send("user-logged", {
                userId: session.value.user.id,
            });

            if (pingInterval.value) clearInterval(pingInterval.value);

            pingInterval.value = setInterval(() => {
                $socket.send("heartbeat:ping", {
                    userId: session.value?.user.id || "",
                });
            }, PING_INTERVAL);
        }

        watcher.value = watch(() => !!session.value, action, {
            immediate: true,
        });
    }

    if (getCurrentInstance()) {
        onUnmounted(() => {
            if (watcher.value) watcher.value();
            if (pingInterval.value) clearInterval(pingInterval.value);
        });
    }

    return {
        init,
    };
}
