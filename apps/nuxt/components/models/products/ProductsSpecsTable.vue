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
    <div class="prose max-w-none space-y-3">
        <h3 class="font-semibold text-lg text-purple-600">
            {{ specs.title }}
        </h3>

        <div class="border rounded-md shadow">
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

        <p
            v-if="specs.description"
            class="text-sm text-gray-600 leading-relaxed"
        >
            {{ specs.description }}
        </p>
    </div>
</template>
