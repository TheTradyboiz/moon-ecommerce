<script setup>
    const route = useRoute();
    const head = useLocaleHead();

    const { safeT } = useSafeTranslation();

    const title = computed(() => safeT(route.meta.title, "fallback"));
</script>

<template>
    <div>
        <Html :lang="head.htmlAttrs.lang" :dir="head.htmlAttrs.dir">
            <Head>
                <Title>{{ title }}</Title>
                <template v-for="link in head.link" :key="link.hid">
                    <Link
                        :id="link.hid"
                        :rel="link.rel"
                        :href="link.href"
                        :hreflang="link.hreflang"
                    />
                </template>
                <template v-for="meta in head.meta" :key="meta.hid">
                    <Meta
                        :id="meta.hid"
                        :property="meta.property"
                        :content="meta.content"
                    />
                </template>
            </Head>
            <Body>
                <slot />
            </Body>
        </Html>
    </div>
</template>
