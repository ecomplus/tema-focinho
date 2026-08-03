<!--
  Card de produto — variante Focinho (pet). Referência: Petz.

  O card mais "macio" dos dez: canto bem arredondado, fundo claro, sem régua
  nem moldura dura. Traz um selo de assinatura acima do preço, porque nesta
  loja a assinatura de ração é o eixo comercial — o card precisa dizer que
  aquele item pode chegar sozinho todo mês, não só que está à venda.

  SELETOR DE QUANTIDADE: recompra conhecida por definição. Quem compra sachê,
  areia ou petisco leva vários e não abre a ficha para decidir. Fica FORA do
  `ALink` (input dentro de `<a>` navega ao clicar), e a moldura do card por
  isso passou do link para a div que envolve os dois.

  ATENÇÃO: o selo é estático. Ligar de verdade depende de o produto ter
  marcação de "assinável" no cadastro. Está listado nas pendências do README.
-->
<template>
  <article
    ref="card"
    :data-sku="product.sku"
    class="group relative mx-auto h-full max-w-[340px] py-2"
  >
    <div
      class="flex h-full flex-col overflow-hidden rounded-3xl bg-white
      transition group-hover:shadow-lg"
    >
      <ALink :href="link" class="flex grow flex-col">
        <div class="relative bg-base-100">
          <span v-if="images?.length" class="text-xs text-opacity-70">
            <AImg
              :picture="images[0]"
              :alt="title"
              class="block aspect-square w-full object-cover"
            />
          </span>
          <div v-else class="aspect-square w-full bg-base-100" />
          <span
            v-if="discountPercentage"
            class=":uno: absolute left-3 top-3 z-20 rounded-full bg-secondary
            px-3 py-0.5 text-xs font-bold text-white"
          >
            -{{ discountPercentage }}%
          </span>
        </div>

        <div class="flex grow flex-col justify-between p-4">
          <component
            :is="headingTag"
            class="line-clamp-2 text-sm font-semibold leading-snug no-underline"
            :class="isActive ? 'text-base-800' : 'text-base-500'"
          >
            {{ title }}
          </component>
          <div class="pt-2">
            <span
              v-if="isActive"
              class="mb-1.5 inline-block rounded-full bg-primary-50 px-2.5
              py-0.5 text-[0.6875rem] font-bold text-primary"
            >
              Assine e economize
            </span>
            <div v-if="isActive" class="[&_*]:font-bold">
              <Prices :product="product" />
            </div>
            <span v-else class="bg-warning-100 text-warning-700 ui-badge">
              {{ !isInStock ? $t.i19outOfStock : $t.i19inactive }}
            </span>
          </div>
        </div>
      </ALink>

      <div v-if="isActive && !hasVariations" class="px-4 pb-4">
        <div v-if="isFailedToCart" class="text-sm text-warning-800">
          {{ $t.i19someItemIsUnavailable }}
        </div>
        <div v-else class="flex items-center gap-2">
          <QuantitySelector
            v-if="!hideQuantitySelector"
            v-model="quantityToAdd"
          />
          <button
            class=":uno: w-full ui-btn-sm ui-btn-primary"
            @click.stop.prevent="loadToCart(quantityToAdd)"
          >
            {{ $t.i19addToCart }}
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
import {
  type Props as UseProductCardProps,
  useProductCard,
} from '@@sf/composables/use-product-card';
import Prices from '~/components/Prices.vue';
import QuantitySelector from '~/components/QuantitySelector.vue';

export type Props = UseProductCardProps & {
  headingTag?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  /* Vitrine estreita (sugestão no carrinho) não comporta o seletor. */
  hideQuantitySelector?: boolean;
}
const props = withDefaults(defineProps<Props>(), {
  headingTag: 'h3',
  hideQuantitySelector: false,
});
const {
  product,
  title,
  link,
  images,
  isInStock,
  isActive,
  discountPercentage,
  hasVariations,
  loadToCart,
  isFailedToCart,
} = useProductCard(props as UseProductCardProps);
const card = ref<HTMLElement | null>(null);
const quantityToAdd = ref(1);
</script>
