<template>
    <section
        class="py-20 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600"
    >
        <div class="container px-4 text-center">
            <div class="max-w-2xl mx-auto space-y-6">
                <h2 class="text-3xl md:text-4xl font-bold text-white">
                    Mantente al día con las últimas ofertas
                </h2>
                <p class="text-purple-100 text-lg">
                    Suscríbete a nuestro newsletter y recibe descuentos
                    exclusivos, nuevos productos y ofertas especiales.
                </p>
                <div class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                    <Input
                        placeholder="Tu email aquí..."
                        class="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                    />
                    <Button class="bg-white text-purple-600 hover:bg-gray-100"
                        >Suscribirse</Button
                    >
                </div>
                <p class="text-xs text-purple-200">
                    No spam. Puedes cancelar en cualquier momento.
                </p>
            </div>
        </div>
    </section>
</template>
