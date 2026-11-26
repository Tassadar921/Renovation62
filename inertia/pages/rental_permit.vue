<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { useI18n } from 'vue-i18n';
import PageHero from '~/components/page-hero.vue';
import CtaBand from '~/components/cta-band.vue';
import ContactActions from '~/components/contact-actions.vue';
import { CircleCheck } from '@lucide/vue';

const { t } = useI18n();

const commitments = ['audit', 'quote', 'documents', 'diagnostics', 'report', 'followUp'] as const;

const checklist = ['electricity', 'fire', 'railings', 'surfaces', 'ventilation', 'insulation', 'joinery', 'sanitary'] as const;

defineProps<{
    content: { title: string; description: string; image: string | null };
}>();
</script>

<template>
    <Head :title="t('pages.rentalPermit.title')">
        <meta head-key="description" name="description" :content="content.title" />
    </Head>

    <PageHero :label="t('pages.rentalPermit.title')" :title="content.title" :description="content.description" :image="content.image" />

    <section class="px-4 sm:px-6 min-[1080px]:px-12 py-20 lg:py-24 bg-muted/50 border-y">
        <div class="w-full max-w-7xl mx-auto">
            <div class="lg:w-2/3 space-y-4">
                <h2 class="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-primary text-balance">{{ t('pages.rentalPermit.what.title') }}</h2>
                <p v-for="paragraph in ['law', 'visit']" :key="paragraph" class="text-lg font-medium text-muted-foreground text-pretty">
                    {{ t(`pages.rentalPermit.what.${paragraph}`) }}
                </p>
            </div>
        </div>
    </section>

    <section class="px-4 sm:px-6 min-[1080px]:px-12 py-20 lg:py-24">
        <div class="w-full max-w-7xl mx-auto grid gap-10 lg:grid-cols-3 lg:gap-16">
            <div class="lg:col-span-2 space-y-4">
                <h2 class="font-serif text-3xl sm:text-4xl font-semibold leading-tight text-primary text-balance">{{ t('pages.rentalPermit.checklist.title') }}</h2>
                <p class="text-lg font-medium text-muted-foreground text-pretty">{{ t('pages.rentalPermit.checklist.description') }}</p>
                <ul class="pt-4 grid gap-3 sm:grid-cols-2 list-none">
                    <li v-for="item in checklist" :key="item" class="flex items-start gap-3 rounded-xl border bg-card px-4 py-3.5 shadow-sm transition-all hover:border-secondary/50 hover:shadow-md">
                        <CircleCheck class="size-5 shrink-0 mt-0.5 text-secondary" aria-hidden="true" />
                        <span class="font-medium text-foreground">{{ t(`pages.rentalPermit.checklist.items.${item}`) }}</span>
                    </li>
                </ul>
            </div>

            <div class="self-start rounded-2xl border-t-4 border-t-secondary bg-card p-6 sm:p-8 shadow-xl shadow-primary/10 space-y-5">
                <h3 class="text-xl font-semibold leading-snug text-primary">{{ t('pages.rentalPermit.commitment.title') }}</h3>
                <ul class="space-y-3 list-none">
                    <li v-for="item in commitments" :key="item" class="flex items-start gap-3">
                        <CircleCheck class="size-5 shrink-0 mt-0.5 text-secondary" aria-hidden="true" />
                        <span class="font-medium text-foreground">{{ t(`pages.rentalPermit.commitment.items.${item}`) }}</span>
                    </li>
                </ul>
            </div>
        </div>
    </section>

    <CtaBand :title="t('pages.rentalPermit.cta.title')" :description="t('pages.rentalPermit.cta.description')">
        <ContactActions :label="t('pages.rentalPermit.cta.button')" />
    </CtaBand>
</template>
