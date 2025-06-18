<script setup lang="ts">
    import { z } from "zod";
    import { useForm } from "vee-validate";
    import { X, Upload, StepBack, StepForward } from "lucide-vue-next";

    const { open } = useModal();
    const { t } = useI18n();

    const Schema = z.object({
        image: z.instanceof(FileList, {
            message: t("models.images.create.fields.image.valid"),
        }),
    });

    const { handleSubmit, setFieldValue, setFieldError, resetField } = useForm({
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

    const onSubmit = handleSubmit((values) => {
        console.log(values);
        open.value = false;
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

                <div v-if="fileURL.size">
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
                                v-for="[
                                    fileName,
                                    previewURL,
                                ] in fileURL.entries()"
                                :key="fileName"
                            >
                                <NuxtImg
                                    :src="previewURL"
                                    class="w-full h-full object-cover rounded-md"
                                />
                            </CarouselItem>
                        </CarouselContent>
                        <div class="flex justify-between mt-2">
                            <Button variant="destructive" size="icon">
                                <X />
                            </Button>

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
