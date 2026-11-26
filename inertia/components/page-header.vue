<script setup lang="ts">
defineProps<{
    label: string;
    title: string;
    description?: string;
}>();
</script>

<template>
    <header class="space-y-4 lg:w-2/3">
        <p
            class="inline-flex items-center gap-2 rounded-full bg-secondary/12 px-3.5 py-1.5 text-sm font-semibold uppercase tracking-wider text-orange-700 ring-1 ring-secondary/25 dark:text-secondary"
        >
            <span class="size-1.5 rounded-full bg-secondary" aria-hidden="true"></span>
            {{ label }}
        </p>
        <h1 class="font-serif text-4xl sm:text-5xl font-semibold leading-tight text-primary text-balance">{{ title }}</h1>
        <span class="block h-1 w-20 rounded-full bg-brand-warm" aria-hidden="true"></span>
        <p v-if="description" class="text-lg font-medium text-muted-foreground text-pretty">{{ description }}</p>
        <slot />
    </header>
</template>
