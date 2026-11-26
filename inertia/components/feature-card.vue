<script setup lang="ts">
import type { Component } from 'vue';

withDefaults(
    defineProps<{
        icon?: Component;
        step?: number;
        title: string;
        description: string;
        headingTag?: 'h2' | 'h3';
    }>(),
    { headingTag: 'h3' }
);
</script>

<template>
    <div
        class="group relative h-full overflow-hidden rounded-xl border bg-card p-6 space-y-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:border-primary/30"
    >
        <span class="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-warm transition-transform duration-300 group-hover:scale-x-100" aria-hidden="true"></span>
        <span v-if="step !== undefined" class="block font-serif text-5xl font-semibold leading-none text-brand-gradient" aria-hidden="true">{{ step }}</span>
        <span
            v-else-if="icon"
            class="flex size-12 items-center justify-center rounded-xl bg-brand-warm text-white shadow-md shadow-secondary/30 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
        >
            <component :is="icon" class="size-6" aria-hidden="true" />
        </span>
        <component :is="headingTag" class="text-lg font-semibold leading-snug text-primary">{{ title }}</component>
        <p class="text-sm font-medium text-muted-foreground">{{ description }}</p>
    </div>
</template>
