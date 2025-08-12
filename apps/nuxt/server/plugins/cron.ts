export default defineNitroPlugin(async () => {
    await cronManager.load();
});
