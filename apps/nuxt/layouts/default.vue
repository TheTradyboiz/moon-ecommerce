<script setup lang="ts">
    import {
        Menu,
        Home,
        User,
        ChevronsUpDown,
        UserPlus,
        LogIn,
        LogOut,
    } from "lucide-vue-next";

    const isMobile = useMediaQuery("(max-width: 768px)");

    const { breadcrumbs } = useBreadcrumb();
    const { user } = useUserSession();
    const { open, modalComponent, setCurrentComponent, modalOptions } =
        useModal();

    const sidebarItems = computed<Components.SidebarGenerate.SidebarContent[]>(
        () => [
            {
                groupName: "components.sidebar.application.group_name",
                items: [
                    {
                        type: "link",
                        label: "pages.home.title",
                        tooltip: "pages.home.title",
                        icon: Home,
                        to: "/",
                    },
                ],
            },
        ],
    );

    const userDropdownItems = computed<Components.GenericDropdown.Item[][]>(
        () => [
            [
                {
                    label: "pages.auth.register.title",
                    icon: UserPlus,
                    action: () => {
                        setCurrentComponent(
                            () =>
                                import(
                                    "~/components/auth/AuthRegisterModal.vue"
                                ),
                        );
                        open.value = true;
                    },
                },
                {
                    label: "pages.auth.login.title",
                    icon: LogIn,
                    action: () => {
                        setCurrentComponent(
                            () =>
                                import("~/components/auth/AuthLoginModal.vue"),
                        );
                        open.value = true;
                    },
                },
                {
                    label: "auth.misc.logout",
                    icon: LogOut,
                    disabled: !!user,
                    action: () => console.log("logout"),
                },
            ],
        ],
    );
</script>

<template>
    <DefaultLayout>
        <div v-if="isMobile">
            <main class="flex flex-col flex-1 w-full">
                <section class="flex-1 overflow-auto p-4 lg:p-6">
                    <slot />
                </section>
            </main>
        </div>
        <div v-else>
            <SidebarProvider>
                <Sidebar collapsible="icon">
                    <SidebarContent>
                        <SidebarGenerate :items="sidebarItems" />
                    </SidebarContent>
                    <SidebarFooter>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <GenericDropdownMenuRoot
                                    :items="userDropdownItems"
                                    :content-props="{
                                        side: 'right',
                                        collisionPadding: { bottom: 10 },
                                    }"
                                >
                                    <template #trigger>
                                        <SidebarMenuButton>
                                            <User />
                                            <span>{{
                                                $t("user.display")
                                            }}</span>
                                            <ChevronsUpDown class="ml-auto" />
                                        </SidebarMenuButton>
                                    </template>
                                </GenericDropdownMenuRoot>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarFooter>
                </Sidebar>
                <main class="flex flex-col flex-1 w-full">
                    <header
                        class="flex items-center justify-between border-b p-4 lg:px-6 h-16"
                    >
                        <div class="flex items-center space-x-2">
                            <SidebarTrigger>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    class="lg:hidden"
                                >
                                    <Menu />
                                    <span class="sr-only">Toggle Sidebar</span>
                                </Button>
                            </SidebarTrigger>

                            <Breadcrumb class="border-l pl-4 px-2">
                                <BreadcrumbList>
                                    <template
                                        v-for="(item, index) in breadcrumbs"
                                        :key="item.type"
                                    >
                                        <BreadcrumbItem>
                                            <template
                                                v-if="item.type === 'item'"
                                            >
                                                <BreadcrumbPage
                                                    class="cursor-default"
                                                >
                                                    {{ $t(item.label) }}
                                                </BreadcrumbPage>
                                            </template>

                                            <template
                                                v-if="item.type === 'link'"
                                            >
                                                <BreadcrumbLink
                                                    :href="item.href"
                                                >
                                                    {{ $t(item.label) }}
                                                </BreadcrumbLink>
                                            </template>

                                            <template
                                                v-if="item.type === 'ellipsis'"
                                            >
                                                <BreadcrumbEllipsis />
                                            </template>

                                            <BreadcrumbSeparator
                                                v-if="
                                                    index <
                                                    breadcrumbs.length - 1
                                                "
                                            />
                                        </BreadcrumbItem>
                                    </template>
                                </BreadcrumbList>
                            </Breadcrumb>
                        </div>
                        <div class="flex items-center gap-2">
                            <SettingsLocale />
                            <SettingsColorMode
                                :content-props="{
                                    align: 'end',
                                }"
                            />
                        </div>
                    </header>
                    <section class="flex-1 overflow-auto p-4">
                        <Sheet
                            v-if="modalOptions.type === 'sheet'"
                            v-model:open="open"
                        >
                            <component :is="modalComponent" />
                        </Sheet>

                        <Dialog
                            v-if="modalOptions.type === 'dialog'"
                            v-model:open="open"
                        >
                            <component :is="modalComponent" />
                        </Dialog>

                        <slot />
                    </section>
                </main>
            </SidebarProvider>
        </div>
    </DefaultLayout>
</template>
