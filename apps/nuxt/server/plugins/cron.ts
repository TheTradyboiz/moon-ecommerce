import { consola } from "consola";

export default defineNitroPlugin(async (nitroApp) => {
    await cronManager.load();

    await withCatch(() =>
        cronManager.register({
            name: CONSTANTS.CRON.SOCKETID_CLEANUP,
            type: "socket-id-cleanup",
            schedule: "* * * * *",
        }),
    );

    nitroApp.hooks.hook("close", async () => {
        return new Promise<void>((resolve) => {
            useDrizzle()
                .delete(tables.socketUsers)
                .then(() => {
                    resolve();
                })
                .catch((error) => {
                    consola.error(error);
                    resolve();
                });
        });
    });
});
