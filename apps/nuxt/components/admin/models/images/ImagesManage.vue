<script setup lang="ts">
    import { Plus } from "lucide-vue-next";

    const { loadComponent, open } = useModal();
</script>

<template>
    <div>
        <div class="mb-6 flex items-center justify-between">
            <p class="text-muted-foreground">
                Gestiona y visualiza tu colección de imágenes
            </p>
            <Button
                @click="
                    () => {
                        loadComponent({
                            loader: () =>
                                import(
                                    '~/components/admin/models/images/ImagesUpload.vue'
                                ),
                        });

                        open = true;
                    }
                "
            >
                <Plus class="w-4 h-4 mr-2" />
                Añadir Imagen
            </Button>
        </div>

        <div class="space-y-4">
            <div class="flex w-full justify-between items-center">
                <h2 class="text-2xl font-semibold">Mis Imágenes</h2>
                <p class="text-sm text-muted-foreground">23 imagenes</p>
            </div>
        </div>
    </div>
</template>
