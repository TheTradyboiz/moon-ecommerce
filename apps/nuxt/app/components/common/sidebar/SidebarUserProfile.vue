<script setup lang="ts">
    import { ChevronsUpDown } from "lucide-vue-next";
    import type { User } from "nuxt-auth-utils";

    const { user } = useUserSession();
    const email = computed(() => {
        if (!user.value) return;
        return maskEmail((user.value as User).email as Branded.Email);
    });
</script>

<template>
    <Avatar class="h-8 w-8 rounded-lg">
        <AvatarImage src="/placeholder.svg" />
    </Avatar>
    <div class="grid flex-1 text-left text-sm leading-tight">
        <span class="truncate font-semibold">{{
            (user as User | undefined)?.name
        }}</span>
        <span class="truncate text-xs">{{ email }}</span>
    </div>
    <ChevronsUpDown class="ml-auto size-4" />
</template>
