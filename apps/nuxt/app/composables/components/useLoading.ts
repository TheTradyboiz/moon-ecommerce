export default function () {
    const loading = useState<boolean>(() => false);

    if (getCurrentInstance()) {
        onBeforeUnmount(() => {
            loading.value = false;
        });
    }

    return {
        loading,
    };
}
