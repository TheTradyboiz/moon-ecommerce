<script setup lang="ts">
    const { t } = useI18n({ useScope: "local" });
</script>

<template>
    <section
        class="py-20 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600"
    >
        <div class="container px-4 text-center">
            <div class="max-w-2xl mx-auto space-y-6">
                <h2 class="text-3xl md:text-4xl font-bold text-white">
                    {{ t("subscribe.title") }}
                </h2>
                <p class="text-purple-100 text-lg">
                    {{ t("subscribe.description") }}
                </p>
                <div class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                    <Input
                        :placeholder="t('subscribe.placeholder')"
                        class="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                    />
                    <Button
                        class="bg-white text-purple-600 hover:bg-gray-100"
                        >{{ t("subscribe.button") }}</Button
                    >
                </div>
                <p class="text-xs text-purple-200">
                    {{ t("subscribe.note") }}
                </p>
            </div>
        </div>
    </section>
</template>

<i18n lang="yaml">
es-ES:
    subscribe:
        title: "Mantente al día con las últimas ofertas"
        description: "Suscríbete a nuestro newsletter y recibe descuentos exclusivos, nuevos productos y ofertas especiales."
        placeholder: "Tu email aquí..."
        button: "Suscribirse"
        note: "No spam. Puedes cancelar en cualquier momento."

en-US:
    subscribe:
        title: "Stay up to date with the latest deals"
        description: "Subscribe to our newsletter and receive exclusive discounts, new products, and special offers."
        placeholder: "Your email here..."
        button: "Subscribe"
        note: "No spam. You can unsubscribe at any time."
</i18n>
