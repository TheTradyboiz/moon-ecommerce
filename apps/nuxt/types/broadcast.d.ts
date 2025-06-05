declare global {
    namespace Broadcast {
        /**
         * Defines the message types that can be send.
         * Every message must have an 'event' property.
         * Can include a 'data' property as well, in case extra information is needed.
         */
        type ChannelMessage = {
            event: "message";
        };

        type ChannelMessageType = ChannelMessage["event"];

        type ChannelMessageDataType<E extends Broadcast.ChannelMessageType> =
            Extract<Broadcast.ChannelMessage, { event: E }> extends {
                data: infer D;
            }
                ? D
                : never;
        
        namespace Options {
            /**
             * Options for 'on' method in broadcast-channel plugin.
             */
            interface On {
                /**
                 * If ```true```, the plugin will gestionate the elimination of the listener
                 * using the onUnmounted hook.
                 * 
                 * @default true
                 */
                autoCleanup: boolean
            }
        }
    }
}

export {};
