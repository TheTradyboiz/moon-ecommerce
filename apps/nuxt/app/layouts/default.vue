<script setup lang="ts">
    import {
        Menu,
        Home,
        User,
        Truck,
        UserCog,
        ChevronsUpDown,
        UserPlus,
        LogIn,
        LogOut,
        Archive,
        Briefcase,
    } from "lucide-vue-next";

    const isMobile = useMediaQuery("(max-width: 768px)");

    const breadcrumb = useBreadcrumb();
    const { safeT } = useSafeTranslation();

    const socketId = useSocketId();
    const modal = useModal();

    const authClient = useAuthClient();
    const { data: session } = await authClient.useSession(useFetch);

    const sidebarItems = computed<Components.SidebarGenerate.SidebarContent[]>(
        () => [
            {
                groupName: "components.sidebar.application.group_name",
                items: [
                    {
                        type: "link",
                        to: "index",
                        label: "pages.home.title",
                        tooltip: "pages.home.title",
                        icon: Home,
                    },
                    {
                        type: "link",
                        to: "collections",
                        label: "pages.collections.title",
                        tooltip: "pages.collections.title",
                        icon: Archive,
                    },
                    {
                        type: "link",
                        to: "orders",
                        label: "pages.orders.title",
                        tooltip: "pages.orders.title",
                        icon: Truck,
                        hidden: !session.value?.user,
                    },
                ],
            },
            {
                groupName: "pages.admin.title",
                items: [
                    {
                        type: "link",
                        to: "admin-images",
                        label: "pages.admin.images.title",
                        tooltip: "pages.admin.images.title",
                        icon: UserCog,
                        hidden: session.value?.user.role !== "admin",
                    },
                    {
                        type: "link",
                        to: "admin-collections",
                        label: "pages.collections.title",
                        tooltip: "pages.collections.title",
                        icon: Briefcase,
                        hidden: session.value?.user.role !== "admin",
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
                        modal.loadComponent({
                            loader: () =>
                                import(
                                    "~/components/auth/modal/AuthRegisterModal.vue"
                                ),
                            key: "auth:register",
                        });
                        modal.open.value = true;
                    },
                },
                {
                    label: "pages.auth.login.title",
                    icon: LogIn,
                    action: () => {
                        modal.loadComponent({
                            loader: () =>
                                import(
                                    "~/components/auth/modal/AuthLoginModal.vue"
                                ),
                            key: "auth:login",
                        });
                        modal.open.value = true;
                    },
                },
                {
                    label: "auth.misc.logout",
                    icon: LogOut,
                    disabled: !session.value,
                    action: async () => await authClient.signOut(),
                },
            ],
        ],
    );

    onMounted(async () => {
        await socketId.init();
    });
</script>

<template>
    <DefaultLayout>
        <div v-if="isMobile">
            <main class="flex flex-col flex-1 w-full">
                <section class="flex-1 overflow-auto p-4 lg:p-6">
                    <Dialog
                        v-if="modal.currentComponent && modal.open"
                        v-model:open="modal.open.value"
                    >
                        <component
                            :is="modal.currentComponent.value.value"
                            v-if="modal.currentComponent.value?.value"
                            v-bind="modal.componentProps.value"
                        />
                    </Dialog>

                    <slot />
                </section>
            </main>
        </div>
        <div v-else>
            <SidebarProvider>
                <Sidebar collapsible="icon" variant="floating" side="left">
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
                                        <SidebarMenuButton
                                            size="lg"
                                            class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground h-8"
                                            :class="{ 'h-12': !!session?.user }"
                                        >
                                            <template v-if="!!session?.user">
                                                <User />
                                                <span>{{
                                                    $t("user.display")
                                                }}</span>
                                                <ChevronsUpDown
                                                    class="ml-auto"
                                                />
                                            </template>

                                            <template v-else>
                                                <LazySidebarUserProfile />
                                            </template>
                                        </SidebarMenuButton>
                                    </template>
                                </GenericDropdownMenuRoot>
                            </SidebarMenuItem>
                        </SidebarMenu>
                    </SidebarFooter>
                </Sidebar>
                <main class="flex flex-col flex-1 w-full">
                    <header
                        class="flex items-center justify-between border-b p-4 lg:px-6 h-16 bg-white/80 dark:bg-gray-950/80 sticky top-0 z-50 backdrop-blur-lg"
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
                                <BreadcrumbList class="h-9 overflow-hidden">
                                    <template
                                        v-for="(item, index) in breadcrumb
                                            .breadcrumbs.value"
                                        :key="item.key"
                                    >
                                        <BreadcrumbItem>
                                            <template
                                                v-if="item.type === 'item'"
                                            >
                                                <BreadcrumbPage
                                                    class="cursor-default truncate"
                                                >
                                                    {{ safeT(item.label) }}
                                                </BreadcrumbPage>
                                            </template>

                                            <template
                                                v-if="item.type === 'link'"
                                            >
                                                <BreadcrumbLink
                                                    :href="item.href"
                                                    class="truncate"
                                                >
                                                    {{ safeT(item.label) }}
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
                                                    breadcrumb.breadcrumbs.value
                                                        .length -
                                                        1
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
                            <ModelsShoppingBagProductCount />
                        </div>
                    </header>
                    <section class="flex-1 overflow-auto p-4">
                        <Sheet
                            v-if="modal.currentComponent && modal.open"
                            v-model:open="modal.open.value"
                        >
                            <component
                                :is="modal.currentComponent.value.value"
                                v-if="modal.currentComponent.value?.value"
                                v-bind="modal.componentProps.value"
                            />
                        </Sheet>

                        {{ session }}

                        <slot />
                    </section>
                </main>
            </SidebarProvider>
        </div>
    </DefaultLayout>
</template>
