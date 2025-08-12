declare global {
    namespace CronManager {
        namespace Methods {
            interface Register {
                name: string;
                schedule: string;
                type: Models.Cron.TaskType;
                args?: object;
            }
        }
    }
}

export {};
