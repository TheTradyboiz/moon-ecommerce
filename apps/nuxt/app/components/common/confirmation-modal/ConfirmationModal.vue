<script setup lang="ts">
    // TODO: use alert dialog instead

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
            $t("components.confirmation_modal.title"),
        ),
        description: safeT(
            props.meta.description,
            $t("components.confirmation_modal.description"),
        ),
        confirmText: safeT(
            props.meta.confirmText,
            $t("components.confirmation_modal.buttons.confirm"),
        ),
        cancelText: safeT(
            props.meta.cancelText,
            $t("components.confirmation_modal.buttons.cancel"),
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
    <AlertDialogContent>
        <AlertDialogHeader>
            <AlertDialogTitle>{{ modalMeta.title }}</AlertDialogTitle>
            <AlertDialogDescription>{{
                modalMeta.description
            }}</AlertDialogDescription>
        </AlertDialogHeader>

        <div class="flex space-x-2 justify-end">
            <AlertDialogAction @click="execute()">
                {{ modalMeta.confirmText }}
            </AlertDialogAction>

            <AlertDialogCancel>
                {{ modalMeta.cancelText }}
            </AlertDialogCancel>
        </div>

        <Separator />

        <AlertDialogFooter class="flex items-center justify-end space-x-2">
            <SettingsLocale />
            <SettingsColorMode />
        </AlertDialogFooter>
    </AlertDialogContent>
</template>
