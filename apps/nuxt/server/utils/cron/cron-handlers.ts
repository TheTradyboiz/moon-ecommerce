import { consola } from "consola";

type Parameters = Record<string, unknown> | null;

export const CronHandlers: Record<
    Models.Cron.TaskType,
    (args: Parameters) => void | Promise<void>
> = {
    "socket-id-cleanup": async (_args: Parameters) => {
        const [error] = await withCatch(async () => {
            const thresholdDate = new Date(
                Date.now() - CONSTANTS.CRON.SOCKETID_INACTIVITY_TRESHOLD,
            );

            const deletedSockets = await useDrizzle()
                .delete(tables.socketUsers)
                .where(lt(tables.socketUsers.lastActive, thresholdDate))
                .returning({ socketId: tables.socketUsers.socketId });

            if (deletedSockets.length > 0) {
                consola.info(
                    `Deleted ${deletedSockets.length} inactive sockets`,
                );
            }
        });

        if (error) consola.error(`[ CRON ] (socket-id-cleanup) ${error}`);
    },
};
