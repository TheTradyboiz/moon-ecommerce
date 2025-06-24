<script setup lang="ts">
    import { z } from "zod";
    import { useForm } from "vee-validate";
    import { X, Upload, StepBack, StepForward } from "lucide-vue-next";
    import { ServerResponseCodes } from "~/types/server-response-codes";
    import type { H3Error } from "h3";

    const { $eventBus } = useNuxtApp();

    const { open } = useModal();
    const { t } = useI18n();

    const Schema = z.object({
        image: z.instanceof(FileList, {
            message: t("models.images.create.fields.image.valid"),
        }),
    });

    const { handleSubmit, setFieldValue, setFieldError, resetField, values } =
        useForm({
            validationSchema: toTypedSchema(Schema),
            initialValues: {
                image: undefined as FileList | undefined,
            },
        });

    const fileURL = useState<Map<string, string>>(
        () => new Map<string, string>(),
    );

    function handleFileChange(event: Event) {
        if (!(event.target instanceof HTMLInputElement)) return;
        const fileList = event.target.files;

        if (!fileList) return;

        const validFiles = Array.from(fileList).filter((file) => {
            if (!file.type.startsWith("image/")) {
                toast.warning("Invalid File", {
                    description: `${file.name} will be skipped`,
                    position: "top-left",
                });

                return false;
            }

            return true;
        });

        if (!validFiles.length) {
            toast.error("Any files match the expected pattern", {
                description: "skipping",
                position: "top-left",
            });

            resetField("image");
            setFieldError("image", "Any files match the expected pattern");

            return;
        }

        Promise.all(
            validFiles.map((file) => {
                const reader = new FileReader();

                reader.addEventListener("load", (e) => {
                    const result = e.target?.result?.toString();

                    if (!result) return;

                    fileURL.value.set(file.name, result);
                });

                reader.readAsDataURL(file);
            }),
        );

        setFieldValue("image", fileList);
    }

    function removeImage(fileName: string) {
        fileURL.value.delete(fileName);

        if (!values.image) return;

        const filteredFiles = Array.from(values.image as FileList).filter(
            (file) => file?.name !== fileName,
        );

        if (filteredFiles.length === 0) {
            resetField("image");
            return;
        }

        const dt = new DataTransfer();
        filteredFiles.forEach((file) => {
            if (file) dt.items.add(file);
        });
        setFieldValue("image", dt.files);
    }

    const onSubmit = handleSubmit((values) => {
        const formData = new FormData();

        Array.from(values.image).forEach((file) =>
            formData.append("image", file),
        );

        $fetch("/api/data/images", {
            method: "POST",
            body: formData,
        })
            .then((response) => {
                if (response.code !== "image-saved") return;

                toast.success(
                    t("models.images.create.success.image_saved.title"),
                );

                open.value = false;

                nextTick(() => {
                    $eventBus.emit("images:refresh");
                });
            })
            .catch((error: H3Error) => {
                const { ErrorCode } = ServerResponseCodes;

                switch (error.statusMessage) {
                    case ErrorCode.NoFormDataReceived: {
                        toast.error(
                            t("models.images.create.errors.no_form_data"),
                            { position: "top-left" },
                        );
                        break;
                    }

                    case ErrorCode.InvalidData: {
                        toast.error(
                            t("models.images.create.errors.invalid_data"),
                            { position: "top-left" },
                        );
                        break;
                    }

                    case ErrorCode.InsertError: {
                        toast.error(
                            t("models.images.create.errors.insert_error"),
                        );
                        break;
                    }

                    default:
                        console.log(error);
                }
            });
    });

    onBeforeUnmount(() => {
        fileURL.value.clear();
    });
</script>

<template>
    <SheetContent>
        <SheetHeader>
            <SheetTitle> {{ $t("models.images.create.label") }} </SheetTitle>
            <SheetDescription />
        </SheetHeader>
        <div class="px-4 space-y-6">
            <form class="space-y-4" @submit="onSubmit">
                <div class="grid grid-cols-1 md:grid-cols-1 gap-6">
                    <FormField name="image">
                        <FormItem>
                            <FormLabel>{{
                                $t("models.images.create.fields.image.label")
                            }}</FormLabel>
                            <FormControl>
                                <Input
                                    multiple
                                    type="file"
                                    @change="handleFileChange"
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    </FormField>
                </div>

                <Button type="submit" class="w-full"> Submit </Button>
            </form>

            <Separator />

            <div class="space-y-4">
                <Label>{{ $t("models.images.create.preview.label") }}</Label>

                <div v-if="fileURL.size" class="space-y-4">
                    <Carousel
                        v-slot="{
                            canScrollNext,
                            canScrollPrev,
                            scrollNext,
                            scrollPrev,
                        }"
                    >
                        <CarouselContent>
                            <CarouselItem
                                v-for="[fileName, previewURL] in fileURL"
                                :key="fileName"
                                class="relative group space-y-2"
                            >
                                <div
                                    class="text-sm font-medium text-right line-clamp-1"
                                >
                                    {{ fileName }}
                                </div>

                                <div class="relative group">
                                    <div
                                        class="aspect-video rounded-lg overflow-hidden bg-gray-100"
                                    >
                                        <NuxtImg
                                            :src="previewURL"
                                            class="w-full h-full object-cover"
                                        />
                                    </div>

                                    <Button
                                        variant="destructive"
                                        size="icon"
                                        class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                        @click="removeImage(fileName)"
                                    >
                                        <X />
                                    </Button>
                                </div>
                            </CarouselItem>
                        </CarouselContent>
                        <div class="flex justify-between items-center mt-2">
                            <div class="text-sm font-medium">
                                {{ fileURL.size }} elements
                            </div>

                            <div class="space-x-2">
                                <Button
                                    :disabled="!canScrollPrev"
                                    size="icon"
                                    @click="scrollPrev"
                                >
                                    <StepBack />
                                </Button>
                                <Button
                                    :disabled="!canScrollNext"
                                    size="icon"
                                    @click="scrollNext"
                                    ><StepForward />
                                </Button>
                            </div>
                        </div>
                    </Carousel>

                    <Separator />

                    <ScrollArea class="w-full h-32 pr-4">
                        <div class="space-y-2">
                            <template
                                v-for="[fileName] in fileURL"
                                :key="fileName"
                            >
                                <div class="flex items-center justify-between">
                                    <div
                                        class="line-clamp-1 text-sm font-medium"
                                    >
                                        {{ fileName }}
                                    </div>
                                    <Button
                                        variant="destructive"
                                        size="icon"
                                        @click="removeImage(fileName)"
                                    >
                                        <X />
                                    </Button>
                                </div>
                            </template>
                        </div>
                    </ScrollArea>
                </div>

                <Card
                    v-else
                    class="h-64 border-2 border-dashed border-muted-foreground/25 flex items-center justify-center"
                >
                    <div class="text-center space-y-2">
                        <Upload class="w-8 h-8 text-muted-foreground mx-auto" />
                        <p class="text-sm text-muted-foreground">
                            {{ $t("models.images.create.preview.select") }}
                        </p>
                    </div>
                </Card>
            </div>

            <Separator />

            <div class="flex space-x-2 justify-end">
                <SettingsLocale />
                <SettingsColorMode :content-props="{ align: 'end' }" />
            </div>
        </div>
    </SheetContent>
</template>
