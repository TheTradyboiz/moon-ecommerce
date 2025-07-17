<script setup lang="ts">
    import { MapPin, Plus, Check, Edit } from "lucide-vue-next";
    import type { WatchStopHandle } from "vue";

    interface Emits {
        valid: [];
        iddle: [];
        forceBack: [];
    }

    const emit = defineEmits<Emits>();

    const { $eventBus } = useNuxtApp();

    const { data, refresh } = useFetch("/api/data/users/address", {
        method: "get",
        key: "user:address",
    });

    const modal = useModal();

    const store = usePlaceOrderStore();
    const { addressId } = storeToRefs(store);

    const addressWatcher = useState<WatchStopHandle | undefined>();

    const selectedAddress = computed(() => {
        if (!data.value || !addressId.value) return;

        return data.value.data.find(
            (address) => address.id === addressId.value,
        );
    });

    function openAddAddressModal() {
        modal.loadComponent({
            loader: () =>
                import("~/components/models/users/UsersAddAddressModal.vue"),
            key: "user:address:add",
        });

        modal.open.value = true;
    }

    onMounted(() => {
        $eventBus.on("user:address:refresh", () => refresh());

        const stopWatcher = watch(
            data,
            () => {
                if (!data.value) return;

                const defaultAddress = data.value.data.find(
                    (address) => address.isDefault,
                );

                if (defaultAddress) {
                    addressId.value = defaultAddress.id;

                    nextTick(() => {
                        stopWatcher();
                    });
                }
            },
            { immediate: true },
        );

        addressWatcher.value = watch(
            addressId,
            () => {
                if (!addressId.value) {
                    emit("iddle");
                    return;
                }

                emit("valid");
            },
            { immediate: true },
        );
    });

    onBeforeUnmount(() => {
        $eventBus.off("user:address:refresh");

        if (addressWatcher.value) addressWatcher.value();
    });
</script>

<template>
    <Card>
        <CardHeader>
            <CardTitle class="font-semibold text-lg flex items-center">
                <MapPin class="mr-2 size-5 text-purple-600" />
                Direccion de Entrega
            </CardTitle>
            <CardDescription>
                <Button
                    variant="outline"
                    size="sm"
                    @click="openAddAddressModal"
                >
                    <Plus class="mr-2 size-4" />
                    Nueva Direccion
                </Button>
            </CardDescription>
        </CardHeader>

        <CardContent>
            <template v-if="data?.data.length === 0">
                <div class="text-center py-8 space-y-4">
                    <div
                        class="size-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto"
                    >
                        <MapPin class="size-8 text-gray-400" />
                    </div>
                    <div class="space-y-2">
                        <h4 class="font-medium text-gray-900">
                            No tienes direcciones guardadas
                        </h4>
                        <p class="text-gray-600 text-sm">
                            Agrega una direccion para continuar con tu pedido
                        </p>
                    </div>
                </div>
            </template>

            <template
                v-if="data?.data && data?.data.length !== 0 && !addressId"
            >
                <div class="space-y-4">
                    <div
                        class="bg-orange-50 border border-orange-200 rounded-lg p-4"
                    >
                        <div class="flex items-center space-x-4">
                            <div class="size-2 bg-orange-500 rounded-full" />
                            <span class="text-orange-700 font-medium"
                                >No tienes ninguna direccion seleccionada</span
                            >
                        </div>
                    </div>

                    <div class="grid gap-3">
                        <div
                            v-for="address in data.data"
                            :key="address.id"
                            class="border rounded-lg p-4 cursor-pointer hover:border-purple-300 hover:bg-purple-50 transition-colors"
                        >
                            <div class="flex items-start flex-col gap-2">
                                <div class="flex-1">
                                    <div
                                        class="flex items-center space-x-2 mb-1"
                                    >
                                        <span class="font-medium">{{
                                            address.firstName
                                        }}</span>
                                        <template v-if="address.isDefault">
                                            <Badge
                                                variant="secondary"
                                                class="text-xs"
                                            >
                                                Por Defecto
                                            </Badge>
                                        </template>
                                    </div>
                                    <ModelsUsersAddressDetails
                                        :address="address"
                                    />
                                </div>

                                <Button
                                    class="cursor-pointer"
                                    variant="outline"
                                    size="sm"
                                    @click="addressId = address.id"
                                >
                                    Seleccionar
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </template>

            <template v-if="data?.data && addressId && selectedAddress">
                <div class="space-y-4">
                    <div
                        class="bg-green-50 border border-green-200 rounded-lg p-4"
                    >
                        <div class="flex items-start flex-col gap-2">
                            <div class="flex-1">
                                <div class="flex items-center space-x-2 mb-2">
                                    <Check class="size-4 text-green-600" />
                                    <span class="text-green-700 font-medium"
                                        >Direccion Seleccionada</span
                                    >
                                </div>

                                <div class="flex items-center space-x-2 mb-1">
                                    <span class="font-medium">{{
                                        selectedAddress.firstName
                                    }}</span>
                                    <template v-if="selectedAddress.isDefault">
                                        <Badge
                                            variant="secondary"
                                            class="text-xs"
                                        >
                                            Por Defecto
                                        </Badge>
                                    </template>
                                </div>

                                <ModelsUsersAddressDetails
                                    :address="selectedAddress"
                                />
                            </div>

                            <Button
                                variant="outline"
                                size="sm"
                                @click="addressId = null"
                            >
                                <Edit class="mr-1 size-3" />
                                Cambiar
                            </Button>
                        </div>
                    </div>
                </div>
            </template>

            <div class="mt-2">
                <slot name="controls" />
            </div>
        </CardContent>
    </Card>
</template>
