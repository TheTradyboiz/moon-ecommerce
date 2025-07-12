<script setup lang="ts">
    interface Props {
        specs: Models.Product.Specs.Table;
    }

    const { specs } = defineProps<Props>();

    const headers = computed(() => specs.data[0]);
    const tableData = computed<Models.Product.Specs.TableRow[]>(
        () => specs.data.slice(1) as Models.Product.Specs.TableRow[],
    );
</script>

<template>
    <div class="prose max-w-none">
        <h3 class="text-2xl font-bold mb-4">
            {{ specs.title }}
        </h3>
        <p v-if="specs.description" class="text-gray-600 leading-relaxed">
            {{ specs.description }}
        </p>

        <div class="px-6 py-4 border rounded-md shadow-md">
            <Table>
                <TableHeader class="p-4">
                    <TableRow>
                        <TableHead
                            v-for="header in headers.labels"
                            :key="header"
                            class="font-bold"
                        >
                            {{ header }}
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow v-for="(row, index) in tableData" :key="index">
                        <TableCell
                            v-for="(header, headerIndex) in headers.labels"
                            :key="headerIndex"
                        >
                            {{ row[header] }}
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    </div>
</template>
