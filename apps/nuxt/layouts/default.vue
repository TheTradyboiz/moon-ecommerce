<script setup lang="ts">
    import { Menu, Home, User, ChevronsUpDown } from "lucide-vue-next";

    const isMobile = useMediaQuery("(max-width: 768px)");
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
                        <SidebarGroup>
                            <SidebarGroupLabel>Home</SidebarGroupLabel>
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    <SidebarMenuItem>
                                        <SidebarMenuButton
                                            as-child
                                            tooltip="Home"
                                        >
                                            <NuxtLink
                                                :to="$localePath({ path: '/' })"
                                            >
                                                <Home />
                                                <span>Home</span>
                                            </NuxtLink>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    </SidebarContent>
                    <SidebarFooter>
                        <SidebarMenu>
                            <SidebarMenuItem>
                                <GenericDropdownMenuRoot
                                    :items="[
                                        [
                                            {
                                                label: 'Home',
                                                icon: Home,
                                                to: '/',
                                            },
                                        ],
                                    ]"
                                    :content-props="{
                                        side: 'right',
                                        collisionPadding: { bottom: 10 },
                                    }"
                                >
                                    <template #trigger>
                                        <SidebarMenuButton>
                                            <User />
                                            <span>User</span>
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
                        class="flex items-center justify-between border-b p-4 lg:px-6"
                    >
                        <div class="flex items-center space-x-2">
                            <SidebarTrigger>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    class="lg:hidden border-r"
                                >
                                    <Menu />
                                    <span class="sr-only">Toggle Sidebar</span>
                                </Button>
                            </SidebarTrigger>
                        </div>
                    </header>
                </main>
            </SidebarProvider>
        </div>
    </DefaultLayout>
</template>
