import type { LucideProps } from "lucide-vue-next";
import type { FunctionalComponent, VNode } from "vue";
import type { RouteParamsRawGeneric } from "vue-router";

declare global {
    namespace Components {
        namespace GenericDropdown {
            type Item = Prettify<
                {
                    label: string;
                    shortcout?: string;
                    icon: FunctionalComponent<LucideProps>;
                    disabled?: boolean;
                    hidden?: boolean;
                } & OneOf<
                    [
                        { to: string; params?: RouteParamsRawGeneric },
                        { action: () => unknown },
                        { sub: GenericDropdownItem[][] },
                    ]
                >
            >;
        }

        namespace SidebarGenerate {
            type BaseSidebarItem = {
                label: string;
                icon: FunctionalComponent<LucideProps> | VNode;
                tooltip: string;
                hidden?: boolean;
            };

            type LinkSidebarItem = BaseSidebarItem & {
                type: "link";
                to: string;
                disabled?: boolean;
            };

            type ButtonSidebarItem = BaseSidebarItem & {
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
                | ButtonSidebarItem
                | DropdownSidebarItem;

            /**
             * Configuration for the group of elements in the sidebar
             * @property groupName - Name of the group to be displayed
             * @property groupAction - Information about the GroupActionButton
             * @property collapsible - Render the SidebarGroup as a collapsible
             * @property items - SubItems to be rendered
             */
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

        namespace Breadcrumb {
            type Item = {
                label: string;
                href?: string;
            };

            type ExtractedFromRoute = {
                label: string;
                href: string;
                key: string;
                type: Exclude<GeneratedItemType, "ellipsis">;
                parent?: Components.Breadcrumb.PageMeta["parent"];
            };

            type GeneratedItem = { key: string } & (
                | { type: "item"; label: string }
                | { type: "ellipsis" }
                | { type: "link"; label: string; href: string }
            );

            type GeneratedItemType =
                Components.Breadcrumb.GeneratedItem["type"];

            interface PageMeta {
                label: string | (() => string);
                type: Exclude<
                    Components.Breadcrumb.GeneratedItemType,
                    "ellipsis"
                >;
                visible?: boolean;
                parent?: {
                    type: Exclude<
                        Components.Breadcrumb.GeneratedItemType,
                        "ellipsis"
                    >;
                };
            }
        }

        type ColorModeOption = {
            value: "light" | "dark" | "system";
            icon: FunctionalComponent<LucideProps>;
            label: string;
        };

        namespace TabManager {
            interface TabMeta {
                label: string;
                value: string;
                actomic?: boolean;
            }

            interface TabDefinition<C extends Component> {
                meta: TabMeta;
                component: Modal.ComponentLoader<C>;
                props?: Modal.ComponentProps<C>;
            }

            interface LoadedComponent<C extends Component> {
                meta: TabMeta;
                component: C;
                props?: Modal.ComponentProps<C>;
            }
        }

        namespace ConfirmModal {
            interface Props {
                action: () => Promise<void> | void;
                meta?: {
                    title?: string;
                    description?: string;
                    confirmText?: string;
                    cancelText?: string;
                };
            }
        }

        namespace Home {
            interface Feature {
                icon: FunctionalComponent<LucideProps>;
                title: string;
                description: string;
                bg: string;
                iconColor: string;
            }
        }
    }
}

export {};
