<script setup lang="ts">
defineProps<{
    label?: string;
    title: string;
    description?: string;
}>();
</script>

<template>
    <section class="relative isolate overflow-hidden px-4 sm:px-6 min-[1080px]:px-12 py-20 lg:py-28 bg-brand text-white">
        <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div class="absolute -top-24 -right-24 size-96 rounded-full bg-secondary/35 blur-3xl"></div>
            <div class="absolute -bottom-32 -left-24 size-96 rounded-full bg-white/10 blur-3xl"></div>
        </div>
        <div class="w-full max-w-3xl mx-auto text-center space-y-4">
            <p v-if="label" class="text-sm font-semibold uppercase tracking-wider text-secondary">{{ label }}</p>
            <h2 class="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-balance">{{ title }}</h2>
            <p v-if="description" class="text-lg font-medium text-white/80 text-balance">{{ description }}</p>
            <div class="pt-4">
                <slot />
            </div>
        </div>
    </section>
</template>
