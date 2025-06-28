import type { User } from "nuxt-auth-utils";
import type { WatchStopHandle } from "vue";

export default function () {
    const watcher = useState<WatchStopHandle | undefined>();
    const { loggedIn, user } = useUserSession();
    const { $socket } = useNuxtApp();

    function init() {
        function action() {
            if (!loggedIn.value || !user.value) return;

            $socket.send("user-logged", {
                userId: (user.value as User).id,
            });
        }

        watcher.value = watch(() => loggedIn.value, action, {
            immediate: true,
        });
    }

    if (getCurrentInstance()) {
        onUnmounted(() => {
            if (watcher.value) watcher.value();
        });
    }

    return {
        init,
    };
}
