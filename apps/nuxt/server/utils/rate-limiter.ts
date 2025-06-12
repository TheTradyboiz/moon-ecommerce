import { RateLimiterMemory } from "rate-limiter-flexible";

type RateLimiterAction = "register" | "login";

interface RateLimitConfig {
    points: number;
    duration: number;
}

// TODO: Values just for testing

const rateLimitConfigs: Record<RateLimiterAction, RateLimitConfig> = {
    register: { points: 500, duration: 60 * 60 },
    login: { points: 100, duration: 60 * 15 },
} as const;

const limiters: Record<RateLimiterAction, RateLimiterMemory> =
    Object.fromEntries(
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
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (_e) {
        return true;
    }
}
