<script setup lang="ts">
import { computed } from 'vue';
import { Head } from '@inertiajs/vue3';
import { Link } from '@adonisjs/inertia/vue';
import { Button } from '~/components/ui/button';
import { useI18n } from 'vue-i18n';
import PageHero from '~/components/page-hero.vue';
import CtaBand from '~/components/cta-band.vue';
import FeatureCard from '~/components/feature-card.vue';
import { ArrowRight, BadgeCheck, Clock, HeartHandshake, Target } from '@lucide/vue';

const { t } = useI18n();

const props = defineProps<{
    content: { title: string; description: string; body: string | null; image: string | null };
}>();

const values = [
    { key: 'precision', icon: Target },
    { key: 'proximity', icon: HeartHandshake },
    { key: 'expertise', icon: BadgeCheck },
    { key: 'reactivity', icon: Clock },
] as const;

const companyFacts = ['director', 'legalName', 'siren', 'creation', 'headquarters'] as const;

// A blank line in the BO separates paragraphs
const paragraphs = computed(() =>
    (props.content.body ?? '')
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean)
);
</script>

<template>
    <Head :title="t('pages.about.title')">
        <meta head-key="description" name="description" :content="content.title" />
    </Head>

    <PageHero :label="t('pages.about.title')" :title="content.title" :description="content.description" :image="content.image" />

    <section class="px-4 sm:px-6 min-[1080px]:px-12 py-20 lg:py-24 bg-muted/50 border-y">
        <div class="w-full max-w-7xl mx-auto grid gap-10 lg:grid-cols-4 lg:gap-16">
            <div class="lg:col-span-3 space-y-5">
                <p v-for="(paragraph, index) in paragraphs" :key="index" class="text-lg font-medium text-foreground/80 text-pretty">{{ paragraph }}</p>
            </div>

            <aside class="self-start rounded-2xl border border-t-4 border-t-secondary bg-card px-6 py-6 shadow-xl shadow-primary/10 space-y-4">
                <h2 class="text-sm font-semibold uppercase tracking-wider text-orange-700 dark:text-secondary">{{ t('pages.about.company.title') }}</h2>
                <dl class="divide-y">
                    <div v-for="fact in companyFacts" :key="fact" class="py-3 first:pt-0 last:pb-0">
                        <dt class="text-sm font-medium text-muted-foreground">{{ t(`pages.about.company.${fact}.label`) }}</dt>
                        <dd class="text-base font-semibold text-foreground">{{ t(`pages.about.company.${fact}.value`) }}</dd>
                    </div>
                </dl>
            </aside>

            <ul class="lg:col-span-4 pt-8 lg:pt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 list-none">
                <li v-for="value in values" :key="value.key">
                    <FeatureCard :icon="value.icon" :title="t(`pages.about.values.${value.key}.title`)" :description="t(`pages.about.values.${value.key}.description`)" heading-tag="h2" />
                </li>
            </ul>
        </div>
    </section>

    <CtaBand :title="t('pages.about.cta.title')" :description="t('pages.about.cta.description')">
        <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button as-child variant="outline" size="lg" class="h-12 px-7 text-base bg-white/10 border-white/40 text-white hover:bg-white/20 hover:text-white">
                <Link route="services">{{ t('pages.about.cta.services') }}</Link>
            </Button>
            <Button as-child variant="secondary" size="lg" class="group gap-2 h-12 px-7 text-base">
                <Link route="contact">
                    {{ t('pages.about.cta.quote') }}
                    <ArrowRight class="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
            </Button>
        </div>
    </CtaBand>
</template>
