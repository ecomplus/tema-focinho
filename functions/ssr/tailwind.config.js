import { fileURLToPath } from 'node:url';
// Ícones: traço redondo e amigável, o mais informal dos dez.
import { icons as iBoxicons } from '@iconify-json/bx';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
process.env.STOREFRONT_BASE_DIR = __dirname;

// eslint-disable-next-line import/first
import { genTailwindConfig } from '@cloudcommerce/storefront/config/storefront.tailwind.mjs';

/*
 * Tema da variante "Focinho" (nicho pet).
 *
 * As cores de marca (primary/secondary) NÃO vêm daqui: são lidas de
 * `content/settings.json` pelo próprio `genTailwindConfig`, para continuarem
 * editáveis pelo CMS. Aqui fica só o que o CMS não expõe.
 *
 * Azul + laranja é o par que o varejo pet brasileiro já usa — é reconhecível
 * de longe e não exige explicação. Deliberadamente a variante mais "alegre"
 * das nove: aqui a compra é afetiva, não técnica.
 *
 * Escala neutra azul-acinzentada, para o azul da marca não ficar isolado.
 *
 * TODO: validar — este nicho ainda NÃO tem marca em
 * `www.e-com.plus/src/config/brands.ts` nem página de segmento. E, diferente
 * de todos os outros oito, NÃO há nenhuma loja pet na base de clientes: a
 * paleta e o posicionamento são hipótese de mercado, sem prova interna.
 */
const themeOptions = {
  generalIconSets: [iBoxicons],
  /*
   * O pacote apelida `i-close` para `x-mark`, nome do heroicons. No conjunto
   * deste tema ele se chama `x`: sem o apelido o botão de fechar do menu,
   * da busca e do carrinho sai vazio, e o build só avisa no meio do log.
   */
  iconAliases: { close: 'x' },
  baseColor: {
    50: '#f9fbfc',
    100: '#eef4f8',
    200: '#dbe6ee',
    300: '#b9cddd',
    400: '#8daabf',
    500: '#6a869c',
    600: '#536b7e',
    700: '#435566',
    800: '#35424f',
    900: '#1f2831',
    950: '#131a20',
  },
};

const tailwindConfig = genTailwindConfig(themeOptions);

// Canto bem arredondado: é o nicho mais afetivo do conjunto.
tailwindConfig.theme.extend.borderRadius = {
  ...tailwindConfig.theme.extend.borderRadius,
  DEFAULT: '0.75rem',
};

export default {
  ...tailwindConfig,
  themeOptions,
};
