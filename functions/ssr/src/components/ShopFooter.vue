<!--
  Rodapé — variante Focinho (pet). Referência: Petz.

  Faixa de assinatura arredondada saltando por cima do rodapé, e o rodapé em
  si claro e macio. É o único dos dez com um bloco de conversão dentro do
  rodapé, porque nesta loja a assinatura de ração é o eixo comercial — o
  último lugar da página ainda vale a pena para oferecê-la.
-->
<template>
  <footer class="mt-auto w-screen bg-base-100 pt-16">
    <div class="ui-section">
      <div
        class="-mt-24 mb-10 rounded-3xl bg-primary px-8 py-7 text-center
        text-white shadow-lg sm:flex sm:items-center sm:justify-between
        sm:text-left"
      >
        <div>
          <p class="font-brand text-xl font-bold">
            Assine a ração e esqueça
          </p>
          <p class="mt-1 text-sm text-white/90">
            A gente calcula quando acaba e manda antes.
          </p>
        </div>
        <a
          href="/p/assinatura"
          class="mt-4 inline-block shrink-0 rounded-full bg-white px-6 py-2.5
          font-bold text-primary transition hover:bg-base-100 sm:mt-0"
        >Ver como funciona</a>
      </div>

      <div class="grid gap-8 pb-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <slot name="logo" />
          <p v-if="$settings.description" class="mt-3 text-sm text-base-600">
            {{ $settings.description }}
          </p>
          <div class="mt-3 flex gap-2 text-base-500">
            <span v-for="(href, network) in socialNetworks" :key="network">
              <SocialNetworkLink :network="network" class="p-1 hover:text-primary">
                <template v-if="network === 'whatsapp'" #append>
                  <span class="ml-1 text-sm text-base-600">
                    {{ $settings.whatsapp }}
                  </span>
                </template>
              </SocialNetworkLink>
            </span>
          </div>
        </div>

        <div v-if="categories?.length">
          <h4 class="mb-3 font-brand text-lg font-bold text-base-900">
            {{ categoriesColTitle || $t.i19categories }}
          </h4>
          <ul class="space-y-2 text-sm">
            <li v-for="({ name, slug }, i) in categories" :key="`c-${i}`">
              <a :href="`/${slug}`" class="text-base-600 ui-link">{{ name }}</a>
            </li>
            <li><a href="/s/" class="text-base-900 ui-link">{{ $t.i19allProducts }}</a></li>
          </ul>
        </div>

        <div v-if="pageLinks?.length">
          <h4 class="mb-3 font-brand text-lg font-bold text-base-900">
            {{ pagesColTitle || $t.i19institutional }}
          </h4>
          <ul class="space-y-2 text-sm">
            <li v-for="({ title, href }, i) in pageLinks" :key="`p-${i}`">
              <ALink :href="href" class="text-base-600 ui-link">{{ title }}</ALink>
            </li>
          </ul>
        </div>

        <div v-if="$settings.phone">
          <h4 class="mb-3 font-brand text-lg font-bold text-base-900">Atendimento</h4>
          <ALink
            :href="`tel:${$settings.phone.replace(/\D/g, '')}`"
            class="text-sm text-base-700 hover:text-primary"
          >{{ $settings.phone }}</ALink>
        </div>
      </div>
    </div>
    <FooterStamps :stamps="stamps" />
  </footer>
</template>

<script setup lang="ts">
import type { Categories } from '@cloudcommerce/api/types';
import type { LayoutContent } from '@@sf/content';
import { socialNetworks } from '@@sf/sf-lib';
import SocialNetworkLink from '@@sf/components/SocialNetworkLink.vue';
import FooterStamps from '~/components/FooterStamps.vue';

export type Props = {
  stamps?: LayoutContent['footer']['stamps'];
  categories?: Array<Partial<Categories> & { name: string; slug: string }>;
  categoriesColTitle?: string;
  pageLinks?: Array<{ title: string; href: string }>;
  pagesColTitle?: string;
}
defineProps<Props>();
</script>
