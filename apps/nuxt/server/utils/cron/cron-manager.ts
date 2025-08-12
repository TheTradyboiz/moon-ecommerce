import cron from "cron";

class CronManager {
    #jobs = new Map<Models.Cron.Select["name"], cron.CronJob>();

    exists(name: Models.Cron.Select["name"]) {
        return this.#jobs.has(name);
    }

    async register(args: Models.Cron.Insert): Promise<Models.Cron.Select> {
        if (this.#jobs.has(args.name)) {
            throw createError({
                statusCode: 400,
                statusMessage: "job_already_exists",
            });
        }

        const [error, tasks] = await withCatch(() =>
            useDrizzle().insert(tables.cronTasks).values(args).returning(),
        );

        if (error || !tasks || tasks.length === 0) {
            throw createError({
                statusCode: 500,
                statusMessage: "insert_error",
            });
        }

        await this.#createJob(tasks[0]);

        return tasks[0];
    }

    async #createJob(task: Models.Cron.Select) {
        if (this.#jobs.has(task.name)) {
            throw createError({
                statusCode: 400,
                statusMessage: "job_already_exists",
            });
        }

        const [error, job] = withCatchSync(() =>
            cron.CronJob.from({
                cronTime: task.schedule,
                onTick: async () => await CronHandlers[task.type](task.args),
                start: false,
            }),
        );

        if (error || !job) {
            throw createError({
                statusCode: 500,
                statusMessage: "internal_server_error",
            });
        }

        this.#jobs.set(task.name, job);

        if (task.enabled) {
            job.start();
        }
    }

    async stop(name: Models.Cron.Select["name"]): Promise<boolean> {
        const job = this.#jobs.get(name);
        if (!job) return false;

        job.stop();
        this.#jobs.delete(name);

        const [error] = await withCatch(() =>
            useDrizzle()
                .update(tables.cronTasks)
                .set({ enabled: false })
                .where(eq(tables.cronTasks.name, name)),
        );

        if (error) {
            throw createError({
                statusCode: 500,
                statusMessage: "update_error",
            });
        }

        return true;
    }

    async enable(name: string): Promise<boolean> {
        const job = this.#jobs.get(name);
        if (!job) return false;

        job.start();

        const [error, tasks] = await withCatch(() =>
            useDrizzle()
                .update(tables.cronTasks)
                .set({ enabled: true })
                .where(eq(tables.cronTasks.name, name))
                .returning(),
        );

        if (error || !tasks || tasks.length === 0) {
            throw createError({
                statusCode: 500,
                statusMessage: "update_error",
            });
        }

        await this.#createJob(tasks[0]);

        return true;
    }

    async load() {
        const [error, tasks] = await withCatch(() =>
            useDrizzle().select().from(tables.cronTasks),
        );

        if (error || !tasks) {
            throw createError({
                statusCode: 500,
                statusMessage: "internal_server_error",
            });
        }

        await Promise.all(tasks.map((task) => this.#createJob(task)));
    }
}

export const cronManager = new CronManager();
