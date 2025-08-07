<script setup lang="ts">
    import { Eye } from "lucide-vue-next";

    interface Props {
        hasChanges: MaybeRefOrGetter<boolean>;
        id: MaybeRefOrGetter<Models.Collection.Base["id"]>;
    }

    const props = defineProps<Props>();

    defineEmits(["click"]);

    const { hasChanges, id } = useReactiveProps(props);
</script>

<template>
    <Card>
        <CardHeader>
            <CardTitle class="font-bold text-lg"> Acciones </CardTitle>
        </CardHeader>
        <CardContent class="space-y-3 flex flex-col">
            <Button
                :disabled="!hasChanges"
                class="bg-purple-600 hover:bg-purple-700 cursor-pointer"
                @click="$emit('click')"
            >
                Guardar Cambios
            </Button>
            <Button variant="outline" as-child>
                <NuxtLink
                    :to="
                        $localeRoute({
                            name: 'collections-id',
                            params: { id },
                        })
                    "
                >
                    <Eye class="mr-2 size-4" />
                    Ver en Sitio
                </NuxtLink>
            </Button>
        </CardContent>
    </Card>
</template>
