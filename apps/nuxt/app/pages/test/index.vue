<script setup lang="ts">
    import { User } from "lucide-vue-next";

    definePageMeta({
        title: "",
        breadcrumb: {
            type: "item",
            label: "dev",
        },
        middleware: ["dev-only"],
    });

    interface Item {
        id: string;
        label: string;
    }

    const items = useState<Item[]>("items", () => []);
    const currentPage = useState(() => 0);
    const hasMore = computed(() => currentPage.value < 10);

    const { loading } = useLoading();

    function loadMore() {
        loading.value = true;

        const currentLength = items.value.length;

        items.value = [
            ...items.value,
            ...Array.from({ length: 100 }).map<Item>((_, index) => {
                const globalIndex = currentLength + index;
                return {
                    id: `${Date.now()}-${globalIndex}`,
                    label: `Item ${globalIndex + 1}`,
                };
            }),
        ];

        currentPage.value++;
        loading.value = false;
    }

    const contextMenuItems = computed<Components.GenericDropdown.Item[][]>(
        () => [
            [
                {
                    label: "Hola",
                    icon: User,
                    action: () => console.log("hello there"),
                },
                {
                    label: "Hola",
                    icon: User,
                    action: () => console.log("hello there"),
                },
                {
                    label: "Hola",
                    icon: User,
                    action: () => console.log("hello there"),
                },
                {
                    label: "Hola",
                    icon: User,
                    sub: [
                        [
                            {
                                label: "Hola",
                                icon: User,
                                action: () => console.log("hello there"),
                            },
                        ],
                        [
                            {
                                label: "Hola",
                                icon: User,
                                action: () => console.log("hello there"),
                            },
                        ],
                    ],
                },
            ],
        ],
    );

    onMounted(() => {
        loadMore();
    });
</script>

<template>
    <div>
        <Sheet>
            <SheetTrigger as-child>
                <Button> Click Me </Button>
            </SheetTrigger>
            <SelectScrollList
                :data="items"
                index="id"
                :component="{ itemHeight: 56 }"
                :has-more="hasMore"
                :loading="loading"
                @load-mode="loadMore"
                @submit="(values) => console.log(values)"
            >
                <template #header>
                    <SheetTitle> Selecciona uno UwU </SheetTitle>
                    <SheetDescription>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Et blanditiis culpa quasi maxime omnis fugiat eum labore
                        minus quis veritatis, id eveniet illum, aliquam cum nemo
                        vitae aspernatur nihil amet.
                    </SheetDescription>
                </template>
                <template #default="{ id, label, $index }">
                    <div class="w-full cursor-pointer h-14">
                        <div
                            class="container h-full px-4 py-2 flex items-center justify-between"
                        >
                            <div>
                                <p class="font-medium">{{ label }}</p>
                                <p class="text-xs text-gray-500">
                                    Id: {{ id }}
                                </p>
                            </div>
                            <div class="text-right text-sm">
                                <p class="text-xs text-gray-400">
                                    Index: {{ $index }}
                                </p>
                            </div>
                        </div>
                    </div>
                </template>
                <template #submit> Submit </template>
            </SelectScrollList>
        </Sheet>
    </div>
</template>
