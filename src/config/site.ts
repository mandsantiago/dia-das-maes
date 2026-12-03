import { proximoDiaDasMaes, formatarDataLonga } from '../lib/datas.mjs';

export const SITE_NAME = 'No Dia das Mães';
export const SITE_URL = 'https://nodiadasmaes.com.br';
export const GA_ID = 'G-Y9CYE29NPX';

export const AUTORA = {
  nome: 'Amanda Santiago',
  url: '/sobre/',
};

/** Data do próximo Dia das Mães, calculada no build (2º domingo de maio). */
export const DIA_DAS_MAES = proximoDiaDasMaes();
export const ANO = DIA_DAS_MAES.getFullYear();
export const DATA_LONGA = formatarDataLonga(DIA_DAS_MAES);

/** Imagem padrão de compartilhamento (WhatsApp, redes). */
export const OG_PADRAO = '/og/padrao.png';

/** Grupos das páginas de presente, na ordem em que aparecem na home. */
export const GRUPOS = {
  preco: 'Por preço',
  estilo: 'Por estilo',
  ocasiao: 'Por ocasião',
  'para-quem': 'Para quem',
  perfil: 'Pelo jeito dela',
  marca: 'Por marca',
} as const;
export type Grupo = keyof typeof GRUPOS;
