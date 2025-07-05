<script setup lang="ts">
    import { Languages } from "lucide-vue-next";
    import type { Locale } from "#i18n";
    import type { AcceptableValue } from "reka-ui";

    const { $eventBus } = useNuxtApp();
    const { locales } = useI18n();
    const router = useRouter();
    const switchLocalePath = useSwitchLocalePath();
    const modal = useModal();

    function changeLocale(locale: AcceptableValue) {
        const targetPath = switchLocalePath(locale as Locale);

        if (modal.open.value) $eventBus.emit("reload:open:modal");

        router.push(targetPath);
    }
</script>

<template>
    <Select :default-value="$i18n.locale" @update:model-value="changeLocale">
        <SelectTrigger class="h-10 w-32">
            <Languages class="size-4" />
            <SelectValue />
        </SelectTrigger>
        <SelectContent>
            <template v-for="locale in locales" :key="locale.code">
                <SelectItem :value="locale.code">
                    {{ locale.language }}
                </SelectItem>
            </template>
        </SelectContent>
    </Select>
</template>
