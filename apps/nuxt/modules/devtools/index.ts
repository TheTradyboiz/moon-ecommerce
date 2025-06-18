import { addDevServerHandler, defineNuxtModule } from "nuxt/kit";
import { defineEventHandler } from "h3";

export default defineNuxtModule({
    meta: {
        name: "devtools",
        configKey: "layerOptions",
        compatibility: {
            nuxt: "^3.0.0",
            bridge: false,
        },
    },
    defaults: {},
    setup: async (_options, nuxt) => {
        addDevServerHandler({
            route: "/.well-known/appspecific/com.chrome.devtools.json",
            handler: defineEventHandler(() => {
                return {
                    workspace: {
                        root: nuxt.options.rootDir,
                        uuid: "QUV+JZudi3NIBbqBuqKctuia/CLw3sMdsiTxHcoffng8ZU5Xe0gsr8V0eQTM6R1fJEYRrowrjnx/m2CNd5T9hA==",
                    },
                };
            }),
        });
    },
});
