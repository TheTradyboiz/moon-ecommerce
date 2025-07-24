<script setup lang="ts">
    // TODO i18n, responsive

    import { Eye, Clock, MapPin, Truck } from "lucide-vue-next";

    interface Props {
        order: Models.Order.CardOrder;
    }

    const props = defineProps<Props>();

    const { locale } = useI18n();

    const productTranslations = computed(() =>
        props.order.product.translations.find((t) => t.locale === locale.value),
    );

    const fullName = computed(
        () => `${props.order.firstName} ${props.order.lastName}`,
    );

    const fullAddress = computed(() => {
        return [
            `${props.order.country}, ${props.order.state}, ${props.order.city}`,
            props.order.addressLine,
            props.order.complementaryAddressLine,
            props.order.company,
            props.order.postalCode
                ? props.order.postalCode.startsWith("#")
                    ? props.order.postalCode
                    : `#${props.order.postalCode}`
                : undefined,
        ]
            .filter(Boolean)
            .join(". ");
    });
</script>

<template>
    <div class="space-y-0">
        <Card class="rounded-b-none border-b-0 bg-gray-50/50 dark:bg-gray-900">
            <CardContent>
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-4">
                        <div class="flex items-center space-x-2 text-sm">
                            <MapPin
                                class="h-4 w-4 text-purple-600 dark:text-purple-400"
                            />
                            <span class="font-medium">{{ fullName }}</span>
                            <span class="text-gray-500">•</span>
                            <span class="text-gray-600 dark:text-gray-400">{{
                                order.phone
                            }}</span>
                        </div>
                    </div>
                    <div class="text-sm text-gray-600">
                        <template v-if="order.shippingMethod">
                            <span class="flex items-center">
                                <Truck class="h-3 w-3 mr-1" />
                                {{ order.shippingMethod }}
                            </span>
                        </template>
                    </div>
                </div>
                <div class="mt-2 text-sm text-gray-600 dark:text-gray-400 pl-6">
                    {{ fullAddress }}
                </div>
            </CardContent>
        </Card>

        <Card class="rounded-t-none hover:shadow-lg transition-shadow">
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
                                order.statusInfo.class,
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
                                order.status === 'shipped' &&
                                order.trackingNumber
                            "
                        >
                            <p class="text-xs" :class="order.statusInfo.class">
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
                            class="cursor-pointer px-2"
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
    </div>
</template>
