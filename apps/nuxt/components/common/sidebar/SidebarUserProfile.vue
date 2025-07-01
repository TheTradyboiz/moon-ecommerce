<script setup lang="ts">
    import { ChevronsUpDown } from "lucide-vue-next";
    import type { User } from "nuxt-auth-utils";

    const { user, loggedIn } = useUserSession();
</script>

<template>
    <div
        v-if="loggedIn && user"
        class="flex items-center p-3 hover:bg-gray-50 rounded-lg transition-all duration-200 cursor-pointer group"
    >
        <div class="flex-shrink-0">
            <Avatar
                class="h-8 w-8 ring-2 ring-gray-200 group-hover:ring-gray-300 transition-all"
            >
                <AvatarImage src="/placeholder.svg" />
            </Avatar>
        </div>

        <div
            v-if="loggedIn && user"
            class="flex-1 min-w-0 ml-3 flex items-center justify-between"
        >
            <div class="flex-1 min-w-0">
                <p
                    class="text-sm font-semibold text-gray-900 truncate group-hover:text-gray-700 transition-colors"
                >
                    {{ (user as User).name }}
                </p>
                <p
                    class="text-xs text-gray-500 truncate group-hover:text-gray-600 transition-colors"
                >
                    {{ maskEmail((user as User).email as Branded.Email) }}
                </p>
            </div>

            <div class="flex-shrink-0 ml-2">
                <ChevronsUpDown
                    class="h-4 w-4 text-gray-400 group-hover:text-gray-600 transition-colors"
                />
            </div>
        </div>
    </div>
</template>
