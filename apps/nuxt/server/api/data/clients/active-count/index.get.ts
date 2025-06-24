import { z } from "zod";

type SuccessCode = "count-sent";

interface Schema {
    data: {
        active: string;
        total: string;
        activeExact: number;
        totalExact: number;
        format: "exact" | "round";
        lastUpdated: Date;
    };
}

const QuerySchema = z.object({
    format: z.enum(["exact", "round"]).optional().default("round"),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode, Schema> => {
        const query = getQuery(event);
        const { format } = QuerySchema.parse(query);

        const activeThreshold = new Date();
        activeThreshold.setDate(activeThreshold.getDate() - 30);

        const [activeUsers] = await useDrizzle()
            .select({ count: count() })
            .from(tables.users)
            .where(gte(tables.users.createdAt, activeThreshold));

        const [totalUsers] = await useDrizzle()
            .select({ count: count() })
            .from(tables.users);

        return {
            code: "count-sent",
            data: {
                active: formatCount(activeUsers.count, format).toString(),
                total: formatCount(totalUsers.count, format).toString(),
                activeExact: activeUsers.count,
                totalExact: totalUsers.count,
                format,
                lastUpdated: new Date(),
            },
        };
    },
);
