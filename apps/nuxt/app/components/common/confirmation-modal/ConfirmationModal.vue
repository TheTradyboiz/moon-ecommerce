<script setup lang="ts">
    import type { H3Error } from "h3";

    interface Props {
        action: () => Promise<void> | void;
        meta?: {
            title?: string;
            description?: string;
            confirmText?: string;
            cancelText?: string;
        };
    }

    const { t } = useI18n();
    const { safeT } = useSafeTranslation();

    const { loading } = useLoading();
    const errorToast = useServerErrorToast();

    const props = withDefaults(defineProps<Props>(), {
        action: () => () => {},
        meta: () => ({}),
    });

    const modalMeta = computed(() => ({
        title: safeT(
            props.meta.title,
            t("components.confirmation_modal.title"),
        ),
        description: safeT(
            props.meta.description,
            t("components.confirmation_modal.description"),
        ),
        confirmText: safeT(
            props.meta.confirmText,
            t("components.confirmation_modal.buttons.confirm"),
        ),
        cancelText: safeT(
            props.meta.cancelText,
            t("components.confirmation_modal.buttons.cancel"),
        ),
    }));

    async function execute() {
        loading.value = true;

        try {
            await props.action();
        } catch (error) {
            errorToast.handle(error as H3Error);
        } finally {
            loading.value = false;
        }
    }
</script>

<template>
    <DialogContent>
        <DialogHeader>
            <DialogTitle>{{ modalMeta.title }}</DialogTitle>
            <DialogDescription>{{ modalMeta.description }}</DialogDescription>
        </DialogHeader>

        <div class="px-6 pb-4">
            <div class="flex space-x-2 justify-end">
                <DialogClose as-child>
                    <Button class="px-6" @click="execute">
                        {{ modalMeta.confirmText }}
                    </Button>
                </DialogClose>

                <DialogClose as-child>
                    <Button variant="outline" class="px-6 bg-transparent">
                        {{ modalMeta.cancelText }}
                    </Button>
                </DialogClose>
            </div>
        </div>

        <Separator />

        <div class="px-6">
            <div class="flex items-center justify-end space-x-2">
                <SettingsLocale />
                <SettingsColorMode />
            </div>
        </div>
    </DialogContent>
</template>
