import { consola } from "consola";

const CLEANUP_INTERVAL = 60000;
const INACTIVITY_THRESHOLD = 120000;

export default defineNitroPlugin((nitroApp) => {
    const cleanupInterval = setInterval(async () => {
        try {
            const thresholdDate = new Date(Date.now() - INACTIVITY_THRESHOLD);

            const deletedSockets = await useDrizzle()
                .delete(tables.socketUsers)
                .where(lt(tables.socketUsers.lastActive, thresholdDate))
                .returning({ socketId: tables.socketUsers.socketId });

            if (deletedSockets.length > 0) {
                consola.info(
                    `Deleted '${deletedSockets.length}' inactive sockets`,
                );
            }
        }
        catch (error) {
            consola.error(error);
        }
    }, CLEANUP_INTERVAL);

    nitroApp.hooks.hook("close", async () => {
        return new Promise<void>((resolve) => {
            useDrizzle()
                .delete(tables.socketUsers)
                .then(() => {
                    clearInterval(cleanupInterval);
                    resolve();
                })
                .catch((error) => {
                    consola.error(error);
                    resolve();
                });
        });
    });
});
