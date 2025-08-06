<script setup lang="ts">
    import { ChevronsUpDown } from "lucide-vue-next";

    const { data: session } = await useAuthClient().useSession(useFetch);

    const email = computed(() => {
        if (!session.value) return;
        return maskEmail(session.value.user.email as Branded.Email);
    });
</script>

<template>
    <Avatar class="h-8 w-8 rounded-lg">
        <AvatarImage src="/placeholder.svg" />
    </Avatar>
    <div class="grid flex-1 text-left text-sm leading-tight">
        <span class="truncate font-semibold">{{ session?.user.name }}</span>
        <span class="truncate text-xs">{{ email }}</span>
    </div>
    <ChevronsUpDown class="ml-auto size-4" />
</template>
