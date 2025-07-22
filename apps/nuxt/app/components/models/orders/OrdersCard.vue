<script setup lang="ts">
    // TODO i18n, responsive

    import { Eye, Clock } from "lucide-vue-next";

    interface Props {
        order: Models.Order.CardOrder;
    }

    const props = defineProps<Props>();

    const { locale } = useI18n();

    const productTranslations = computed(() =>
        props.order.product.translations.find((t) => t.locale === locale.value),
    );
</script>

<template>
    <Card class="hover:shadow-lg transition-shadow">
        <CardContent>
            <div class="grid md:grid-cols-4 gap-6">
                <div class="flex items-center space-x-4">
                    <div class="relative size-20 flex-shrink-0">
                        <NuxtImg
                            :src="order.product.mainImage.image"
                            class="h-full w-full object-cover rounded-lg"
                        />
                    </div>
                    <div class="flex-1 min-w-0">
                        <h3 class="font-semibold text-sm truncate">
                            {{ productTranslations?.name }}
                        </h3>
                        <p
                            v-if="order.itemCount > 1"
                            class="text-xs text-gray-500 dark:text-gray-300"
                        >
                            {{ `+${order.itemCount - 1} productos` }}
                        </p>
                    </div>
                </div>

                <div class="space-y-2">
                    <div>
                        <p class="text-sm font-medium">
                            Pedido #{{ order.id }}
                        </p>
                        <p class="text-xs text-gray-500 dark:text-gray-400">
                            {{ order.createdAt.toLocaleString() }}
                        </p>
                    </div>
                    <div>
                        <p class="text-lg font-bold text-purple-600">
                            {{ order.total.format() }}
                        </p>
                        <p class="text-xs text-gray-500 dark:text-gray-400">
                            {{ order.itemCount }} Productos
                        </p>
                    </div>
                </div>

                <div class="space-y-2">
                    <Badge
                        :class="[
                            'border-0 cursor-default',
                            order.statusInfo.color,
                            order.statusInfo.bgColor,
                        ]"
                    >
                        <component
                            :is="order.statusInfo.icon"
                            class="mr-1 size-3"
                        />
                        <span>
                            {{ $t(order.statusInfo.label) }}
                        </span>
                    </Badge>

                    <template
                        v-if="
                            order.status === 'shipped' && order.trackingNumber
                        "
                    >
                        <p class="text-xs" :class="order.statusInfo.color">
                            <Clock class="inline size-3 mr-1" />
                            Numero de Rastreo:
                            {{ order.trackingNumber }}
                        </p>
                    </template>
                </div>

                <div class="flex flex-col space-y-2">
                    <Button
                        as-child
                        variant="outline"
                        size="sm"
                        class="cursor-pointer"
                    >
                        <!-- TODO i18n -->
                        <NuxtLink
                            :to="
                                $localeRoute({
                                    name: 'orders-id',
                                    params: { id: order.id },
                                })
                            "
                        >
                            <Eye class="mr-2 size-3" />
                            Ver Detalles
                        </NuxtLink>
                    </Button>
                </div>
            </div>
        </CardContent>
    </Card>
</template>
