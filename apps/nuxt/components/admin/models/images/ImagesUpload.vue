<script setup lang="ts">
    import { z } from "zod";
    import { useForm } from "vee-validate";
    import { X, Upload } from "lucide-vue-next";

    const { open } = useModal();
    const { t } = useI18n();

    const Schema = z.object({
        image: z.instanceof(FileList, {
            message: t("models.images.create.fields.image.valid"),
        }),
    });

    const { handleSubmit, setFieldValue, setFieldError } = useForm({
        validationSchema: toTypedSchema(Schema),
        initialValues: {
            image: undefined as FileList | undefined,
        },
    });

    const fileURL = useState<string | undefined>();

    function handleFileChange(event: Event) {
        if (!(event.target instanceof HTMLInputElement)) return;
        const files = event.target.files;

        if (!files) return;

        const [file] = files;

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setFieldError("image", t("models.image.create.fields.image.valid"));
            return;
        }

        const dt = new DataTransfer();
        dt.items.add(file);
        const fileList = dt.files;

        setFieldValue("image", fileList);

        const reader = new FileReader();

        reader.addEventListener("load", (e) => {
            fileURL.value = e.target?.result?.toString();
        });

        reader.readAsDataURL(file);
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
                                <Input type="file" @change="handleFileChange" />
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

                <div v-if="fileURL" class="relative">
                    <Card class="overflow-hidden">
                        <NuxtImg
                            :src="fileURL"
                            class="w-full h-full object-cover"
                        />
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            class="absolute top-2 right-2"
                            @click="
                                () => {
                                    setFieldValue('image', undefined);
                                    fileURL = undefined;
                                }
                            "
                        >
                            <X class="size-4" />
                        </Button>
                    </Card>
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
