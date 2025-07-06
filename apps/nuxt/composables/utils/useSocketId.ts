import type { User } from "nuxt-auth-utils";
import type { WatchStopHandle } from "vue";

const PING_INTERVAL = 30000;

export default function () {
    const { loggedIn, user } = useUserSession();
    const { $socket } = useNuxtApp();

    const watcher = useState<WatchStopHandle | undefined>(
        "use-socket-id:watcher",
    );
    const pingInterval = useState<NodeJS.Timeout>(
        "use-socket-id:ping-interval",
    );

    function init() {
        function action() {
            if (!loggedIn.value || !user.value) return;

            $socket.send("user-logged", {
                userId: (user.value as User).id,
            });

            if (pingInterval.value) clearInterval(pingInterval.value);

            pingInterval.value = setInterval(() => {
                $socket.send("heartbeat:ping", {
                    userId: (user.value as User).id,
                });
            }, PING_INTERVAL);
        }

        watcher.value = watch(() => loggedIn.value, action, {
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
