// TODO: try-catchs everywhere

import type { ScheduledTask } from "node-cron";
import { schedule } from "node-cron";

async function DummyHandler(args: any) {
    console.warn(args);
}

class CronManager {
    #jobs = new Map<Models.Cron.Select["name"], ScheduledTask>();

    async register(args: Models.Cron.Insert): Promise<Models.Cron.Select> {
        const [task] = await useDrizzle()
            .insert(tables.cronTasks)
            .values(args)
            .returning();

        if (!task) {
            throw createError({
                statusCode: 500,
                statusMessage: "insert_error",
            });
        }

        await this.#createJob(task);

        return task;
    }

    async #createJob(task: Models.Cron.Select) {
        if (this.#jobs.has(task.name)) {
            throw createError({
                statusCode: 400,
                statusMessage: "job_already_exists",
            });
        }

        const job = schedule(
            task.schedule,
            async () => await DummyHandler(task.args),
        );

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

        await useDrizzle()
            .update(tables.cronTasks)
            .set({ enabled: false })
            .where(eq(tables.cronTasks.name, name));

        return true;
    }

    async enable(name: string): Promise<boolean> {
        const job = this.#jobs.get(name);
        if (!job) return false;

        job.start();

        const [task] = await useDrizzle()
            .update(tables.cronTasks)
            .set({ enabled: true })
            .where(eq(tables.cronTasks.name, name))
            .returning();

        await this.#createJob(task);

        return true;
    }

    async load() {
        const tasks = await useDrizzle().select().from(tables.cronTasks);

        await Promise.all(tasks.map((task) => this.#createJob(task)));
    }
}

export const cronManager = new CronManager();
