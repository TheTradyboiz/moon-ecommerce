<script setup lang="ts">
    import { Edit, Eye, MoreHorizontal, Trash2 } from "lucide-vue-next";

    interface Props {
        searchValue: MaybeRefOrGetter<string>;
        collections: MaybeRefOrGetter<
            | Prettify<Models.Collection.Base & { productCount: number }>[]
            | undefined
        >;
    }

    const props = defineProps<Props>();
    const { locale } = useI18n();
    const { searchValue, collections } = useReactiveProps(props);

    const emptyMessage = computed<string>(() => {
        if (!searchValue.value) return "No hay colecciones creadas";
        return "No se encontraron colecciones";
    });

    const localizedData = computed(() => {
        if (!collections.value) return;

        return collections.value
            .map((item) => {
                const translation = item.translations.find(
                    (t) => t.locale === locale.value,
                );

                if (!translation) return undefined;

                return {
                    ...item,
                    translations: translation,
                };
            })
            .filter((item) => item !== undefined);
    });

    const dropdownItems = computed<Components.GenericDropdown.Item[][][]>(
        () => {
            if (!collections.value) return [];

            return collections.value.map<Components.GenericDropdown.Item[][]>(
                (collection) => [
                    [
                        {
                            label: "models.collections.admin.actions.view_site",
                            to: "collections-id",
                            params: { id: collection.id },
                            icon: Eye,
                        },
                    ],
                    [
                        {
                            label: "models.collections.admin.actions.edit",
                            to: "admin-collections-id",
                            params: { id: collection.id },
                            icon: Edit,
                        },
                        {
                            label: "models.collections.admin.actions.delete",
                            icon: Trash2,
                            action: () => {
                                console.error("implement this");
                            },
                        },
                    ],
                ],
            );
        },
    );
</script>

<template>
    <Card class="py-0">
        <CardContent class="px-0">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead class="pl-4">
                            {{ $t("models.collections.admin.headers.name") }}
                        </TableHead>
                        <TableHead>
                            {{ $t("models.collections.admin.headers.status") }}
                        </TableHead>
                        <TableHead>
                            {{
                                $t("models.collections.admin.headers.products")
                            }}
                        </TableHead>
                        <TableHead>
                            {{ $t("models.collections.admin.headers.updated") }}
                        </TableHead>
                        <TableHead class="pr-4 w-[50px]">
                            {{ $t("models.collections.admin.actions.title") }}
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <template v-if="collections?.length === 0">
                        <TableRow>
                            <TableCell colspan="5" class="text-center py-8">
                                <div class="text-gray-900">
                                    {{ emptyMessage }}
                                </div>
                            </TableCell>
                        </TableRow>
                    </template>
                    <template v-else>
                        <template
                            v-for="(collection, index) in localizedData"
                            :key="collection.id"
                        >
                            <TableRow>
                                <TableCell class="pl-4">
                                    <div>
                                        <div class="font-medium">
                                            {{ collection.translations.name }}
                                        </div>
                                        <div
                                            class="text-sm text-gray-500 max-w-xs truncate"
                                        >
                                            {{
                                                collection.translations
                                                    .description
                                            }}
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge class="border">
                                        {{ collection.status }}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <div class="font-medium">
                                        {{ collection.productCount }}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div class="text-sm">
                                        {{
                                            new Date(
                                                collection.updatedAt,
                                            ).toLocaleDateString(locale)
                                        }}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <GenericDropdownMenuRoot
                                        :items="dropdownItems[index]!"
                                        :content-props="{
                                            align: 'end',
                                        }"
                                    >
                                        <template #trigger>
                                            <Button variant="ghost" size="sm">
                                                <MoreHorizontal
                                                    class="h-4 w-4"
                                                />
                                            </Button>
                                        </template>
                                    </GenericDropdownMenuRoot>
                                </TableCell>
                            </TableRow>
                        </template>
                    </template>
                </TableBody>
            </Table>
        </CardContent>
    </Card>
</template>
