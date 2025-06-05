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
    }
}

export {};
