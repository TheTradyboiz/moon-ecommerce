<script setup lang="ts">
    import { Languages } from "lucide-vue-next";
    import type { Locale } from "#i18n";
    import type { AcceptableValue } from "reka-ui";

    const { locales, locale } = useI18n();
    const router = useRouter();
    const switchLocalePath = useSwitchLocalePath();

    function changeLocale(locale: AcceptableValue) {
        const targetPath = switchLocalePath(locale as Locale);

        router.push(targetPath);
    }
</script>

<template>
    <Select :model-value="locale" @update:model-value="changeLocale">
        <SelectTrigger class="h-10 w-32">
            <Languages class="size-4" />
            <SelectValue />
        </SelectTrigger>
        <SelectContent>
            <template v-for="_locale in locales" :key="_locale.code">
                <SelectItem :value="_locale.code">
                    {{ _locale.language }}
                </SelectItem>
            </template>
        </SelectContent>
    </Select>
</template>
