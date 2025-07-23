<template>
    <section
        class="py-20 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600"
    >
        <div class="container px-4 text-center">
            <div class="max-w-2xl mx-auto space-y-6">
                <h2 class="text-3xl md:text-4xl font-bold text-white">
                    {{ $t("components.home.subscribe.title") }}
                </h2>
                <p class="text-purple-100 text-lg">
                    {{ $t("components.home.subscribe.description") }}
                </p>
                <div class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                    <Input
                        :placeholder="
                            $t('components.home.subscribe.placeholder')
                        "
                        class="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                    />
                    <Button
                        class="bg-white text-purple-600 hover:bg-gray-100"
                        >{{ $t("components.home.subscribe.button") }}</Button
                    >
                </div>
                <p class="text-xs text-purple-200">
                    {{ $t("components.home.subscribe.note") }}
                </p>
            </div>
        </div>
    </section>
</template>
