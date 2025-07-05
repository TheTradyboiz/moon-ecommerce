<template>
    <SheetContent>
        <SheetHeader>
            <SheetTitle>{{ $t("auth.login.slogan.title") }}</SheetTitle>
            <SheetDescription>
                {{ $t("auth.login.slogan.description") }}
            </SheetDescription>
        </SheetHeader>
        <div class="px-4 space-y-6">
            <LazyAuthLogin hydrate-on-interaction />
            <Separator />
            <div class="flex space-x-2 justify-end">
                <SettingsLocale />
                <SettingsColorMode :content-props="{ align: 'end' }" />
            </div>
        </div>
    </SheetContent>
</template>
