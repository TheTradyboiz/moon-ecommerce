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

        type BaseSidebarItem = {
            label: string;
            icon: FunctionalComponent<LucideProps>;
            tooltip: string;
            hidden?: boolean;
        };

        type LinkSidebarItem = BaseSidebarItem & {
            type: "link";
            to: string;
            disabled?: boolean;
        };

        type ButtonSiddebarItem = BaseSidebarItem & {
            type: "button";
            action: () => unknown;
            disabled?: boolean;
        };

        type DropdownSidebarItem = BaseSidebarItem & {
            type: "dropdown";
            subItems: GenericDropdownItem[][];
        };

        type SidebarContentItem =
            | LinkSidebarItem
            | ButtonSiddebarItem
            | DropdownSidebarItem;

        type SidebarContent = {
            groupName?: string;
            groupAction?: {
                title: string;
                icon: FunctionalComponent<LucideProps>;
                action: () => unknown;
            };
            collapsible?: boolean;
            items: SidebarContentItem[];
        };
    }
}

export {};
