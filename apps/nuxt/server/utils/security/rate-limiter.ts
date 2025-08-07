import { RateLimiterMemory } from "rate-limiter-flexible";

type RateLimiterAction = "register" | "login" | "email:sent" | "healthcheck";

interface RateLimitConfig {
    points: number;
    duration: number;
}

// TODO: Values just for testing

const rateLimitConfigs: Record<RateLimiterAction, RateLimitConfig> = {
    "register": { points: 5, duration: 60 * 60 },
    "login": { points: 10, duration: 60 * 15 },
    "email:sent": { points: 10, duration: 60 * 60 },
    "healthcheck": { points: 5, duration: 60 * 60 },
} as const;

const limiters: Record<RateLimiterAction, RateLimiterMemory>
    = Object.fromEntries(
        Object.entries(rateLimitConfigs).map(([action, config]) => [
            action,
            new RateLimiterMemory(config),
        ]),
    ) as Record<RateLimiterAction, RateLimiterMemory>;

export async function isRateLimited(
    ip: string,
    action: keyof typeof limiters,
): Promise<boolean> {
    try {
        await limiters[action].consume(ip);
        return false;
    }
    // eslint-disable-next-line unused-imports/no-unused-vars
    catch (_e) {
        return true;
    }
}
