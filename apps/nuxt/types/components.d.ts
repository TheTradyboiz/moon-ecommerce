import type { LucideProps } from "lucide-vue-next";
import type { FunctionalComponent } from "vue";

declare global {
    namespace Components {
        type GenericDropdownItem = Prettify<
            {
                label: string;
                shortcout?: string;
                icon: FunctionalComponent<LucideProps>;
                disabled?: boolean;
                hidden?: boolean;
            } & OneOf<
                [
                    { to: string },
                    { action: () => unknown },
                    { sub: GenericDropdownItem[][] },
                ]
            >
        >;
    }
}

export {};
