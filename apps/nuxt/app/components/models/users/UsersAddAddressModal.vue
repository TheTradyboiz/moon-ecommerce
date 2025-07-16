<template>
    <SheetContent>
        <ScrollArea class="h-full">
            <SheetHeader class="flex-shrink-0">
                <SheetTitle />
                <SheetDescription />
            </SheetHeader>

            <div class="pl-4 pr-6 space-y-6">
                <ModelsUsersAddAddress />

                <Separator />

                <div class="flex space-x-2 justify-end pb-12">
                    <SettingsLocale />
                    <SettingsColorMode :content-props="{ align: 'end' }" />
                </div>
            </div>
        </ScrollArea>
    </SheetContent>
</template>
