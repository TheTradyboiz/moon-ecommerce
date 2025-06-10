<script setup lang="ts">
    definePageMeta({
        title: "auth.register.title",
        breadcrumb: {
            type: "item",
            label: "auth.register.title",
        },
    });
</script>

<template>
    <section class="h-full w-full flex items-center">
        <div class="container px-4">
            <Card>
                <CardHeader>
                    <CardTitle>{{ $t("auth.register.title") }}</CardTitle>
                </CardHeader>
                <CardContent>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    Iusto cum, qui ab repellat voluptate optio quibusdam
                    possimus ratione deleniti amet porro veritatis dicta vitae
                    eveniet dolor quis maxime, ad laborum!
                </CardContent>
            </Card>
        </div>
    </section>
</template>
