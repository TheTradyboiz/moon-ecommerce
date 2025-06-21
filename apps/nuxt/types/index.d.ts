import type { Emitter } from "mitt";
import "vue-router";

declare module "vue-router" {
    interface RouteMeta {
        breadcrumb: {
            label: string | (() => string);
            type: Exclude<Components.Breadcrumb.GeneratedItemType, "ellipsis">;
            visible?: boolean;
            parent?: {
                type: Exclude<
                    Components.Breadcrumb.GeneratedItemType,
                    "ellipsis"
                >;
            };
        };
    }
}

declare module "#app" {
    interface NuxtApp {
        $broadcast: {
            channel: BroadcastChannel;
            notify: <E extends Broadcast.ChannelMessageType>(
                message: Extract<Broadcast.ChannelMessage, { event: E }>,
            ) => void;
            on: <E extends Broadcast.ChannelMessageType>(
                event: E,
                callback: (data: Broadcast.ChannelMessageDataType<E>) => void,
                options?: Partial<Broadcast.Options.On>,
            ) => { key: string };
            off: <E extends Broadcast.ChannelMessageType>(
                event: E,
                { key }: { key: string },
            ) => void;
        };

        $socket: {
            status: "OPEN" | "CONNECTING" | "CLOSED";
            send: <Event extends Socket.toServerEvent>(
                event: Event,
                data: Socket.toServerEventDataMap[Event],
            ) => void;
            on: <TargetEvent extends Socket.toClientEvent>(
                targetEvent: TargetEvent,
                cb: (data: Socket.toClientEventDataMap[TargetEvent]) => void,
            ) => void;
        };

        $eventBus: Emitter<EventBus.Events>;
    }

    interface PageMeta {
        title: string;
        breadcrumb: {
            label: string | (() => string);
            type: Exclude<Components.Breadcrumb.GeneratedItemType, "ellipsis">;
            visible?: boolean;
            parent?: {
                type: Exclude<
                    Components.Breadcrumb.GeneratedItemType,
                    "ellipsis"
                >;
            };
        };
    }
}

declare module "vue" {
    interface ComponentCustomProperties {
        $broadcast: {
            channel: BroadcastChannel;
            notify: <E extends Broadcast.ChannelMessageType>(
                message: Extract<Broadcast.ChannelMessage, { event: E }>,
            ) => void;
            on: <E extends Broadcast.ChannelMessageType>(
                event: E,
                callback: (data: Broadcast.ChannelMessageDataType<E>) => void,
                options?: Partial<Broadcast.Options.On>,
            ) => { key: string };
            off: <E extends Broadcast.ChannelMessageType>(
                event: E,
                { key }: { key: string },
            ) => void;
        };

        $socket: {
            status: "OPEN" | "CONNECTING" | "CLOSED";
            send: <Event extends Socket.toServerEvent>(
                event: Event,
                data: Socket.toServerEventDataMap[Event],
            ) => void;
            on: <TargetEvent extends Socket.toClientEvent>(
                targetEvent: TargetEvent,
                cb: (data: Socket.toClientEventDataMap[TargetEvent]) => void,
            ) => void;
        };

        $eventBus: Emitter<EventBus.Events>;
    }
}

declare global {
    type Prettify<T> = {
        [K in keyof T]: T[K];
    } & {};

    type MergeTypes<
        TypesArray extends unknown[],
        Res = object,
    > = TypesArray extends [infer Head, ...infer Rem]
        ? MergeTypes<Rem, Res & Head>
        : Res;

    type OneOf<
        TypesArray extends unknown[],
        Res = never,
        AllProperties = MergeTypes<TypesArray>,
    > = TypesArray extends [infer Head, ...infer Rem]
        ? OneOf<Rem, Res | OnlyFirst<Head, AllProperties>, AllProperties>
        : Res;

    type OnlyFirst<F, S> = F & { [Key in keyof Omit<S, keyof F>]?: never };

    type ArrayType<T> = T extends (infer U)[] ? U : never;
}

export {};
