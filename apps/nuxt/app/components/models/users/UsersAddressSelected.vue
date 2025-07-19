<script setup lang="ts">
    import { Edit, Check } from "lucide-vue-next";

    interface Props {
        selectedAddress: MaybeRefOrGetter<
            ChangeProperties<
                Models.User.Address.Select,
                { updatedAt: Date | string; createdAt: Date | string }
            >
        >;
    }

    const props = defineProps<Props>();
    const selected = computed(() => toValue(props.selectedAddress));

    const store = usePlaceOrderStore();
    const { addressId } = storeToRefs(store);
</script>

<template>
    <div
        class="bg-green-50 dark:bg-gray-900 border border-green-200 dark:border-gray-950 rounded-lg p-4"
    >
        <div class="flex items-start flex-col gap-2">
            <div class="flex-1">
                <div class="flex items-center space-x-2 mb-2">
                    <Check class="size-4 text-green-600 dark:text-purple-600" />
                    <span
                        class="text-green-700 dark:text-purple-600 font-medium"
                        >Direccion Seleccionada</span
                    >
                </div>

                <div class="flex items-center space-x-2 mb-1">
                    <span class="font-medium">{{ selected.firstName }}</span>
                    <template v-if="selected.isDefault">
                        <Badge variant="secondary" class="text-xs">
                            Por Defecto
                        </Badge>
                    </template>
                </div>

                <ModelsUsersAddressDetails :address="selected" />
            </div>

            <Button
                variant="outline"
                size="sm"
                class="cursor-pointer"
                @click="addressId = null"
            >
                <Edit class="mr-1 size-3" />
                Cambiar
            </Button>
        </div>
    </div>
</template>
