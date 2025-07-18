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

        <DialogFooter>
            <DialogClose as-child>
                <Button variant="outline" :disabled="loading" @click="execute">
                    {{ modalMeta.confirmText }}
                </Button>
            </DialogClose>

            <DialogClose as-child>
                <Button>
                    {{ modalMeta.cancelText }}
                </Button>
            </DialogClose>
        </DialogFooter>
    </DialogContent>
</template>
