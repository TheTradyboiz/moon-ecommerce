<script setup lang="ts">
    const emit = defineEmits(["ready"]);

    onMounted(() => {
        emit("ready");
    });
</script>

<template>
    <SheetContent>
        <SheetHeader>
            <SheetTitle> {{ $t("auth.register.slogan.title") }} </SheetTitle>
            <SheetDescription>{{
                $t("auth.register.slogan.description")
            }}</SheetDescription>
        </SheetHeader>
        <div class="px-4 space-y-6">
            <LazyAuthRegister hydrate-on-interaction />
            <Separator />
            <div class="flex space-x-2 justify-end">
                <SettingsLocale />
                <SettingsColorMode :content-props="{ align: 'end' }" />
            </div>
        </div>
    </SheetContent>
</template>
