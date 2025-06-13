<script setup lang="ts">
    const emit = defineEmits(["ready"]);

    onMounted(() => {
        emit("ready");
    });
</script>

<template>
    <SheetContent>
        <SheetHeader>
            <SheetTitle>Login</SheetTitle>
            <SheetDescription
                >Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                Quisquam ducimus nisi dolorum cum quidem corrupti laboriosam
                iste inventore adipisci aut, dolor modi provident enim minus?
                Delectus ratione cum maxime in?</SheetDescription
            >
        </SheetHeader>
        <div class="px-4 space-y-6">
            <LazyAuthLogin hydrate-on-interaction />
            <Separator />
            <div class="flex space-x-2 justify-end">
                <SettingsLocale />
                <SettingsColorMode :content-props="{ align: 'end' }" />
            </div>
        </div>
    </SheetContent>
</template>
