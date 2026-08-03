<!--
  Carrinho — variante Focinho (pet).

  Traz a assinatura para dentro do carrinho, que e onde a decisao de
  recorrencia realmente acontece: o bloco de recompra fica acima do botao de
  fechar pedido, nao numa pagina institucional.

  O seletor de frequencia e ILUSTRATIVO — nao existe modulo de assinatura
  instalado nesta loja de demonstracao, entao ele nao altera o pedido.
-->
<template>
  <aside class="flex h-screen flex-col bg-white">
    <header class="flex items-center justify-between bg-primary px-5 py-4">
      <span class="font-brand text-xl font-extrabold text-white">
        {{ $t.i19myShoppingCart }}
      </span>
      <span class="rounded-full bg-white/25 px-2.5 py-0.5 text-sm font-bold
        text-white">
        {{ totalItems }}
      </span>
    </header>
    <article class="grow overflow-y-auto bg-primary-50/40">
      <div v-if="freeShippingFromValue" class="px-4 py-3 text-center text-sm">
        <template v-if="freeShippingFromValue > shoppingCart.subtotal">
          {{ $t.i19add$1ToEarn.replace('$1',
            $money(freeShippingFromValue - shoppingCart.subtotal)) }}
          <strong class="lowercase">{{ $t.i19freeShipping }}</strong>
        </template>
        <template v-else>
          {{ $t.i19freeShippingFrom }} {{ $money(freeShippingFromValue) }}
        </template>
      </div>
      <ul class="flex flex-col-reverse px-4 pb-2">
        <li v-for="(item, i) in shoppingCart.items" :key="item._id || i">
          <CartItem :item="item" class="mb-3 rounded-xl bg-white p-3" />
        </li>
      </ul>
      <CartSuggestedProducts
        v-if="suggestedProductIds.length"
        :ordered-product-ids="suggestedProductIds"
      />
    </article>
    <footer class="border-t border-base-200 px-5 py-4">
      <div class="rounded-xl border-2 border-secondary p-3">
        <p class="text-sm font-bold text-base-900">
          Assinar e economizar 10%
        </p>
        <p class="mt-0.5 text-xs text-base-600">
          Receba sempre que acabar, sem precisar lembrar
        </p>
        <div class="mt-2 flex gap-1.5">
          <span
            v-for="f in frequencias"
            :key="f"
            class="rounded-full border border-base-300 px-2.5 py-1 text-xs
            text-base-600"
          >
            {{ f }}
          </span>
        </div>
      </div>
      <div class="mt-4 flex items-baseline justify-between">
        <span class="text-sm text-base-600">{{ $t.i19subtotal }}</span>
        <Prices :price="shoppingCart.subtotal" class="text-xl font-bold" />
      </div>
      <CheckoutLink
        to="checkout"
        class="mt-3 block w-full rounded-full bg-primary py-4 text-center text-sm
        font-bold text-white no-underline transition hover:brightness-110"
      >
        {{ $t.i19checkout }}
      </CheckoutLink>
      <a
        href="#"
        @click.prevent="emit('close')"
        class="mt-3 block text-center text-sm text-base-500 ui-link"
      >
        {{ $t.i19continueShopping }}
      </a>
    </footer>
  </aside>
</template>

<script setup lang="ts">
import { freeShippingFromValue } from '@@sf/state/modules-info';
import { shoppingCart, totalItems } from '@@sf/state/shopping-cart';
import CheckoutLink from '@@sf/components/CheckoutLink.vue';
import Prices from '~/components/Prices.vue';
import CartItem from '~/components/CartItem.vue';
import CartSuggestedProducts from '~/components/CartSuggestedProducts.vue';
import { suggestedProductIds } from '~/state/cart-suggested-products';

const emit = defineEmits(['close']);
const frequencias = ['30 dias', '45 dias', '60 dias'];
</script>
