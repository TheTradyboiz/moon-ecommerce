export default function () {
    const modal = useModal();

    function show(props: Components.ConfirmModal.Props) {
        modal.loadComponent({
            loader: () =>
                import(
                    "~/components/common/confirmation-modal/ConfirmationModal.vue"
                ),
            props,
            key: `confirmation-modal:${props.meta?.title}`,
        });

        modal.open.value = true;
    }

    return {
        show,
    };
}
