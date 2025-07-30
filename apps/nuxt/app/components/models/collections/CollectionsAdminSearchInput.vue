<script setup lang="ts">
    import { Search, Download, Upload } from "lucide-vue-next";

    const searchValue = defineModel<string>({ default: "" });
</script>

<template>
    <Card>
        <CardContent>
            <div
                class="grid grid-cols-1 md:grid-cols-[4fr__1fr] gap-4 items-center justify-between"
            >
                <div class="relative w-full max-w-xl">
                    <Search
                        class="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400"
                    />
                    <Input
                        v-model="searchValue"
                        placeholder="Buscar colecciones..."
                        class="pl-10"
                    />
                </div>
                <div class="flex gap-2">
                    <Button variant="outline" size="sm" class="grow">
                        <Download class="mr-2 size-4" />
                        Exportar
                    </Button>
                    <Button variant="outline" size="sm" class="grow">
                        <Upload class="mr-2 size-4" />
                        Importar
                    </Button>
                </div>
            </div>
        </CardContent>
    </Card>
</template>
