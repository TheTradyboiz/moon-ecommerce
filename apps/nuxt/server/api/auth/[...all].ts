export default defineWrappedResponseHandler((event) => {
    return auth.handler(toWebRequest(event));
});
