<!--
  Ficha de pet: para quem é, e QUANTO DURA.

  O dono compra saco de 15 kg sem saber se são três semanas ou três meses. A
  conta usa o consumo médio por porte e o saco escolhido na página; é estimativa
  e está dito. A dose certa é a do rótulo e a do veterinário.
-->
<template>
  <div class="grid gap-4">
    <ul v-if="perfil.length" class="flex flex-wrap gap-2 text-sm">
      <li
        v-for="{ icone, texto } in perfil"
        :key="texto"
        class="flex items-center gap-1.5 rounded-full bg-primary-100 px-3 py-1.5
        font-semibold text-primary-800"
      >
        <i class="text-lg" :class="icone"></i>
        {{ texto }}
      </li>
    </ul>
    <div v-if="gramas" class="rounded-3xl bg-base-100 p-5">
      <p class="font-brand text-lg font-bold text-base-900">Quanto dura aí em casa?</p>
      <label for="pesoPet" class="mt-1 block text-sm text-base-700">
        Peso do {{ isGato ? 'gato' : 'cão' }}: <strong>{{ pesoPet }} kg</strong>
      </label>
      <input
        id="pesoPet"
        v-model.number="pesoPet"
        type="range"
        min="1"
        :max="isGato ? 10 : 50"
        class="mt-2 w-full accent-primary"
      />
      <p class="mt-2 text-base text-base-900" role="status">
        Um saco de {{ rotuloSaco }} dura cerca de
        <strong class="text-primary">{{ dias }} dias</strong>.
      </p>
      <p class="mt-1 text-xs text-base-600">
        Estimativa com {{ consumo }} g por dia. A quantidade certa está no rótulo
        e com o veterinário.
      </p>
    </div>
    <p v-if="isAssinavel" class="flex items-center gap-2 text-sm text-base-700">
      <i class="text-xl text-secondary i-bx-calendar-check"></i>
      Dá para programar a próxima entrega depois da compra.
    </p>
  </div>
</template>

<script setup lang="ts">
import type { Products } from '@cloudcommerce/api/types';
import { medidaSpec, textoSpec } from '~/lib/specs';

export type Props = { product: Products, variationId?: string | null }
const props = defineProps<Props>();
const specs = computed(() => props.product.specifications);
const isGato = computed(() => /gatos/i.test(props.product.sku || ''));
const perfil = computed(() => {
  const idade = textoSpec(specs.value, 'idade');
  const porte = textoSpec(specs.value, 'porte');
  return [
    idade && { icone: 'i-bx-cake', texto: idade },
    porte && { icone: 'i-bx-ruler', texto: `Porte: ${porte.toLowerCase()}` },
  ].filter(Boolean) as Array<{ icone: string, texto: string }>;
});
const isAssinavel = computed(() => Boolean(textoSpec(specs.value, 'assinavel')));
/* O saco escolhido na grade vale mais que o peso do cadastro. */
const rotuloSaco = computed(() => {
  const { variations } = props.product;
  const variacao = variations?.find(({ _id }) => _id === props.variationId);
  const escolhido = Object.values(variacao?.specifications || {})[0]?.[0]?.text;
  return escolhido || textoSpec(specs.value, 'peso');
});
const gramas = computed(() => {
  if (!/^ração$/i.test(textoSpec(specs.value, 'tipo'))) return 0;
  const medida = medidaSpec({ peso: [{ text: rotuloSaco.value }] }, 'peso');
  return medida && !medida.isVolume ? medida.base : 0;
});
const pesoPet = ref(isGato.value ? 4 : 12);
/* Consumo por peso metabólico (kg^0,75), arredondado de 5 em 5 g. */
const consumo = computed(() => {
  const fator = isGato.value ? 20 : 33;
  return Math.round((fator * pesoPet.value ** 0.75) / 5) * 5;
});
const dias = computed(() => Math.max(1, Math.round(gramas.value / consumo.value)));
</script>
