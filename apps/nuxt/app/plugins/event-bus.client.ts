import mitt from "mitt";

export default defineNuxtPlugin({
    name: "event-bus",
    setup() {
        const eventBus = mitt<EventBus.Events>();

        return {
            provide: {
                eventBus,
            },
        };
    },
});
