<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { useI18n } from 'vue-i18n';
import PageHero from '~/components/page-hero.vue';
import CtaBand from '~/components/cta-band.vue';
import ContactActions from '~/components/contact-actions.vue';
import { ref } from 'vue';
import ServiceAreaMap from '~/components/service-area-map.vue';
import ServiceAreaChecker, { type Municipality } from '~/components/service-area-checker.vue';

const { t } = useI18n();

const checkedPlace = ref<Municipality | null>(null);

defineProps<{
    content: { title: string; description: string; image: string | null };
}>();
</script>

<template>
    <Head :title="t('pages.serviceArea.title')">
        <meta head-key="description" name="description" :content="content.title" />
    </Head>

    <PageHero :label="t('pages.serviceArea.title')" :title="content.title" :description="content.description" :image="content.image" />

    <section class="px-4 sm:px-6 min-[1080px]:px-12 py-20 lg:py-24 bg-muted/50 border-y">
        <div class="w-full max-w-7xl mx-auto">
            <div class="space-y-6">
                <div class="lg:w-1/2">
                    <ServiceAreaChecker @place="checkedPlace = $event" />
                </div>
                <ServiceAreaMap :place="checkedPlace" />
            </div>
        </div>
    </section>

    <CtaBand :title="t('pages.serviceArea.outside.title')">
        <ContactActions :label="t('pages.serviceArea.outside.button')" />
    </CtaBand>
</template>
