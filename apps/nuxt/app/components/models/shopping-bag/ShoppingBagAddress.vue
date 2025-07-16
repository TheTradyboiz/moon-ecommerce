<script setup lang="ts">
    import { MapPin, Plus } from "lucide-vue-next";

    interface Emits {
        valid: [];
    }

    defineEmits<Emits>();

    const { $eventBus } = useNuxtApp();

    const { data, refresh } = useFetch("/api/data/users/address", {
        method: "get",
        key: "user:address",
    });

    const modal = useModal();

    const store = usePlaceOrderStore();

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
    });

    onBeforeUnmount(() => {
        $eventBus.off("user:address:refresh");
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

            <div class="mt-2">
                <slot name="controls" />
            </div>
        </CardContent>
    </Card>
</template>
