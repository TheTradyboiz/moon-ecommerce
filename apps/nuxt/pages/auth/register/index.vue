<script setup lang="ts">
    import { Users, Star, TrendingUp } from "lucide-vue-next";

    definePageMeta({
        title: "auth.register.title",
        breadcrumb: {
            type: "item",
            label: "auth.register.title",
        },
    });
</script>

<template>
    <section class="space-y-6 md:p-8">
        <div class="flex items-center justify-between">
            <div>
                <h1 class="text-3xl font-bold tracking-tight">
                    Registro de Nuevo Cliente
                </h1>
                <p class="text-muted-foreground">
                    Completa el formulario para crear una cuenta en nuestra
                    tienda
                </p>
            </div>
            <Badge variant="secondary" class="hidden md:flex">
                <Users class="mr-1 h-3 w-3" />
                Registro
            </Badge>
        </div>

        <div class="grid xl:grid-cols-[3fr__1fr] gap-4">
            <Card class="basis-2/3">
                <CardContent>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Itaque suscipit deleniti omnis quos id? Blanditiis iste non
                    aperiam doloremque repudiandae. Laboriosam ad quae ducimus
                    dicta deleniti. Nam ducimus accusamus odio?
                </CardContent>
            </Card>

            <div class="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle class="text-lg"
                            >Estadísticas de Clientes</CardTitle
                        >
                    </CardHeader>
                    <CardContent class="space-y-3">
                        <div class="flex items-center gap-2">
                            <div class="h-2 w-2 rounded-full bg-green-500" />
                            <span class="text-sm">2,847 clientes activos</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <div class="h-2 w-2 rounded-full bg-blue-500" />
                            <span class="text-sm">156 registros este mes</span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle class="text-lg"
                            >Consejos de Registro</CardTitle
                        >
                        <CardDescription
                            >Para una mejor experiencia</CardDescription
                        >
                    </CardHeader>
                    <CardContent class="space-y-3">
                        <div class="flex items-start gap-2">
                            <Star class="h-4 w-4 text-yellow-500 mt-0.5" />
                            <span class="text-sm"
                                >Usa una contraseña segura</span
                            >
                        </div>

                        <div class="flex items-start gap-2">
                            <TrendingUp class="h-4 w-4 text-green-500 mt-0.5" />
                            <span class="text-sm"
                                >Completa tu perfil al 100%</span
                            >
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    </section>
</template>
