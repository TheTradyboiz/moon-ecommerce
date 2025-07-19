<script setup lang="ts">
    import { Trash } from "lucide-vue-next";

    interface Props {
        address: ChangeProperties<
            Models.User.Address.Select,
            {
                createdAt: Date | string;
                updatedAt: Date | string;
            }
        >;
    }

    const props = defineProps<Props>();
    defineEmits(["click"]);

    const { $eventBus } = useNuxtApp();
    const { t } = useI18n();
    const errorToast = useServerErrorToast();
    const confirmation = useConfirmationModal();

    function deleteAddress({ id }: Pick<Models.User.Address.Select, "id">) {
        $fetch("/api/data/users/address", {
            method: "DELETE",
            body: {
                id,
            },
        })
            .then((response) => {
                if (response.code !== "address-deleted") return;

                $eventBus.emit("user:address:refresh");
            })
            .catch((error) =>
                errorToast.handle(error, {
                    handler: {
                        unauthorized: {
                            title: t(
                                "models.users.delete_address.errors.unauthorized.title",
                            ),
                            description: t(
                                "models.users.delete_address.errors.unauthorized.description",
                            ),
                        },
                    },
                }),
            );
    }

    function handleDelete() {
        confirmation.show({
            action: () => deleteAddress({ id: props.address.id }),
        });
    }
</script>

<template>
    <div
        class="border rounded-lg p-4 cursor-pointer hover:border-purple-300 dark:hover:border-purple-600 hover:bg-purple-50 dark:hover:bg-gray-950 transition-colors"
    >
        <div class="flex items-start flex-col gap-2">
            <div class="flex-1">
                <div class="flex items-center space-x-2 mb-1">
                    <span class="font-medium">{{ address.firstName }}</span>
                    <template v-if="address.isDefault">
                        <Badge variant="secondary" class="text-xs">
                            Por Defecto
                        </Badge>
                    </template>
                </div>
                <ModelsUsersAddressDetails :address="address" />
            </div>

            <div class="flex items-center space-x-2">
                <Button
                    variant="outline"
                    class="cursor-pointer"
                    @click="$emit('click')"
                >
                    Seleccionar
                </Button>

                <Button
                    variant="destructive"
                    size="icon"
                    class="cursor-pointer"
                    @click="handleDelete"
                >
                    <Trash class="size-4" />
                </Button>
            </div>
        </div>
    </div>
</template>
