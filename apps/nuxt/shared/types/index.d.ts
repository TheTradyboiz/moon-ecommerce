import type { Emitter } from "mitt";
import "vue-router";

declare module "vue-router" {
    interface RouteMeta {
        breadcrumb: Components.Breadcrumb.PageMeta;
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
        breadcrumb: Components.Breadcrumb.PageMeta;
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

export { };
