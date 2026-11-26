<script setup lang="ts">
import { ImageIcon } from '@lucide/vue';

defineProps<{
    label: string;
    title: string;
    description?: string;
    // Administrable image (BO > page), placeholder when missing
    image?: string | null;
}>();
</script>

<template>
    <section class="relative isolate overflow-hidden min-h-svh px-4 sm:px-6 min-[1080px]:px-12 pt-36 pb-20 lg:pt-40 lg:pb-16">
        <!-- Decorative colour blobs -->
        <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div class="absolute -top-32 -left-32 size-[32rem] rounded-full bg-primary/12 blur-3xl"></div>
            <div class="absolute top-1/3 -right-40 size-[36rem] rounded-full bg-secondary/18 blur-3xl"></div>
            <div
                class="absolute inset-0 bg-[radial-gradient(var(--color-primary)_1px,transparent_1px)] bg-size-[22px_22px] opacity-[0.07] mask-[linear-gradient(to_bottom,black,transparent_70%)]"
            ></div>
        </div>

        <div class="w-full max-w-7xl mx-auto grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
            <div class="space-y-4 text-center lg:text-left">
                <p
                    class="inline-flex items-center gap-2 rounded-full bg-secondary/12 px-3.5 py-1.5 text-sm font-semibold uppercase tracking-wider text-orange-700 ring-1 ring-secondary/25 dark:text-secondary"
                >
                    <span class="size-1.5 rounded-full bg-secondary" aria-hidden="true"></span>
                    {{ label }}
                </p>
                <h1 class="font-serif text-4xl sm:text-5xl font-semibold leading-tight text-primary text-balance">{{ title }}</h1>
                <span class="mx-auto lg:mx-0 block h-1 w-20 rounded-full bg-brand-warm" aria-hidden="true"></span>
                <p v-if="description" class="text-lg font-medium text-muted-foreground text-balance max-w-xl mx-auto lg:mx-0">{{ description }}</p>

                <div v-if="$slots.actions" class="pt-4 flex flex-col items-center lg:items-start gap-6">
                    <slot name="actions" />
                </div>
            </div>

            <div class="relative mx-auto w-full max-w-md lg:max-w-none">
                <!-- Offset frame behind the image -->
                <div class="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl bg-brand-warm opacity-90" aria-hidden="true"></div>
                <div class="relative aspect-4/5 lg:aspect-auto lg:h-[calc(100svh-14rem)] lg:min-h-[28rem] lg:max-h-[44rem] overflow-hidden rounded-2xl bg-muted shadow-2xl shadow-primary/20">
                    <img v-if="image" :src="image" :alt="title" class="size-full object-cover" fetchpriority="high" />
                    <div v-else class="size-full flex items-center justify-center bg-brand">
                        <ImageIcon class="size-12 text-white/50" aria-hidden="true" />
                    </div>
                </div>

                <slot name="badge" />
            </div>
        </div>
    </section>
</template>
