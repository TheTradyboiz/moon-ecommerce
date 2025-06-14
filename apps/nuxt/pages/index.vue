<script setup lang="ts">
    definePageMeta({
        title: "pages.home.title",
        breadcrumb: {
            label: "pages.home.title",
            type: "item",
        },
    });

    const { $broadcast } = useNuxtApp();
    const { user, session } = useUserSession();
    const { on } = useRouteError();

    onMounted(() => {
        $broadcast.on(
            "message",
            () => {
                console.log("Button was clicked on other page");
            },
            { autoCleanup: true },
        );

        on("not_enough_permissions", () => {
            toast.warning("Not Enough Permissions");
        });
    });
</script>

<template>
    <div>
        <code>
            <pre>
                {{ user }}
            </pre>
            <pre>
                {{ session }}
            </pre>
        </code>
        <Button @click="$broadcast.notify({ event: 'message' })">
            Click me
        </Button>
    </div>
</template>
