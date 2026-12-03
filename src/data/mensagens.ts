// Mensagens para o Dia das Mães, por categoria. Textos originais do site, revisados para servir a filhos e filhas.

export interface CategoriaMensagens {
  id: string;
  titulo: string;
  /** Rótulo curto do menu da página */
  rotulo: string;
  descricao: string;
  itens: string[];
}

export const categorias: CategoriaMensagens[] = [
  {
    id: 'curtas',
    rotulo: 'Curtas',
    titulo: 'Mensagens curtas para o Dia das Mães',
    descricao: 'Para o cartão do presente, a legenda da foto ou um recado rápido.',
    itens: [
      'Mãe, você é meu lugar seguro. Feliz Dia das Mães!',
      'Tudo de bom que existe em mim começou em você.',
      'Obrigado(a) por me amar até nos dias em que eu não facilitei.',
      'Mãe: a primeira voz, o primeiro colo, o amor de sempre.',
      'Se o amor tivesse um endereço, seria o seu abraço.',
      'Hoje e todos os dias: te amo, mãe.',
      'Você faz o simples virar extraordinário. Feliz dia, mãe!',
    ],
  },
  {
    id: 'emocionantes',
    rotulo: 'Emocionantes',
    titulo: 'Mensagens emocionantes para a mãe',
    descricao: 'Textos mais longos, para ler em voz alta ou escrever numa carta.',
    itens: [
      'Mãe, você é a razão dos meus sorrisos mais verdadeiros e o meu porto seguro em qualquer tempestade. Ter você na minha vida é a maior sorte que eu poderia ter. Te amo infinitamente!',
      'Se o amor tivesse rosto, com certeza teria o seu. Com você eu aprendi o que é amar de verdade. Você é meu maior exemplo, mãe.',
      'Você me ensinou a voar, mas sempre foi o lugar para onde eu quis voltar. Obrigado(a) por ser minha base, minha força e o meu amor mais puro. Feliz Dia das Mães!',
      'Suas mãos construíram o mundo em que eu vivo, e o seu amor é o alicerce de tudo o que eu sou. Que Deus te abençoe hoje e sempre, mãe.',
      'Cada noite sem dormir, cada joelho ralado que você beijou, cada medo que você espantou: eu me lembro de tudo. Você é minha heroína. Feliz Dia das Mães!',
      'De todas as coisas lindas que a vida me deu, a mais bonita é você. Obrigado(a) por nunca desistir de mim, mãe.',
      'Você me conhece melhor do que eu mesmo(a). Sabe dos meus medos e dos meus sonhos e, mesmo assim, me ama sem condição. Obrigado(a) por existir.',
      'Se eu pudesse escolher qualquer mãe no mundo, escolheria você de novo, sem pensar duas vezes. Você é perfeita do seu jeitinho.',
      'Você plantou amor e hoje colhe gratidão. Fez o seu melhor, e foi mais do que suficiente. O mundo precisa de mais mães como você.',
      'Nos meus dias mais difíceis, foi no seu colo que eu encontrei paz. Mãe, você é meu conforto e a minha maior riqueza.',
      'Para a mulher que merece todos os títulos do mundo (rainha, guerreira, protetora, amiga), mas que prefere ser chamada só de mãe. Te amo para sempre.',
    ],
  },
  {
    id: 'whatsapp',
    rotulo: 'WhatsApp',
    titulo: 'Mensagens para mandar no WhatsApp',
    descricao: 'Curtinhas, com emoji, para mandar logo cedo no domingo.',
    itens: [
      'Bom dia para a melhor mãe do mundo! 🌷 Hoje o dia é todo seu. Feliz Dia das Mães! 💕',
      'Mãe, não dá para resumir em uma mensagem tudo o que você significa, mas dá para começar: te amo! ❤️',
      'Passando para lembrar que você é a minha pessoa favorita. Feliz Dia das Mães! 🌸',
      'Mãe, obrigado(a) por cada café, cada conselho e cada "me avisa quando chegar". 🥰',
      'Hoje eu queria estar aí para te dar o abraço mais apertado do mundo. Fica com este por enquanto: 🤗 Feliz Dia das Mães!',
    ],
  },
  {
    id: 'evangelicas',
    rotulo: 'Evangélicas',
    titulo: 'Mensagens evangélicas e cristãs',
    descricao: 'Para mães de fé. Veja também os versículos para o Dia das Mães.',
    itens: [
      'Mãe, depois de Deus, você é a minha maior certeza. Que o Senhor continue te guardando e enchendo seus dias de paz.',
      'Agradeço a Deus todos os dias por ter me dado você como mãe. Seu amor é reflexo do amor dEle na minha vida.',
      '"Levantam-se seus filhos e chamam-na bem-aventurada" (Provérbios 31:28). Hoje sou eu que me levanto para te honrar, mãe.',
      'Que a graça de Deus te sustente como você sempre sustentou a nossa família com suas orações. Feliz Dia das Mães!',
    ],
  },
  {
    id: 'saudade',
    rotulo: 'Mãe que já partiu',
    titulo: 'Mensagens para a mãe que já partiu',
    descricao: 'Para quem vai passar o dia com saudade. Cada pessoa vive essa data de um jeito, e tudo bem.',
    itens: [
      'Mãe, a saudade não diminui, mas o amor também não. Você continua em cada coisa boa que eu faço.',
      'Hoje eu não posso te abraçar, mas posso honrar tudo o que você me ensinou. Feliz Dia das Mães, onde você estiver.',
      'Você partiu, mas deixou tanto amor que ele ainda me alcança todos os dias.',
      'Te carrego no nome, no jeito de rir e nas receitas de domingo. Saudade eterna, mãe.',
    ],
  },
  {
    id: 'sogra',
    rotulo: 'Sogra',
    titulo: 'Mensagens para a sogra',
    descricao: 'Carinhosas sem exagero, para mandar com ou sem presente.',
    itens: [
      'Obrigado(a) por ter criado a pessoa que eu amo e por me receber como parte da família. Feliz Dia das Mães!',
      'Tudo de bom que eu admiro em quem eu amo tem um pouco de você. Feliz Dia das Mães, sogrinha!',
      'Hoje é dia de agradecer à mulher que me deu o melhor presente da minha vida: o seu filho (a sua filha). Feliz Dia das Mães!',
    ],
  },
  {
    id: 'esposa',
    rotulo: 'Esposa',
    titulo: 'Mensagens para a esposa',
    descricao: 'Para a mãe dos seus filhos, com ou sem a ajuda das crianças.',
    itens: [
      'Ver você sendo mãe me faz te admirar ainda mais. Obrigado por cuidar da nossa família com tanto amor. Feliz Dia das Mães!',
      'Nossos filhos têm sorte de ter você. E eu tenho mais sorte ainda de dividir a vida com você.',
      'Hoje a casa é sua, o descanso é seu e o amor de todos nós também. Feliz Dia das Mães, amor.',
    ],
  },
  {
    id: 'avo',
    rotulo: 'Avó',
    titulo: 'Mensagens para a avó',
    descricao: 'Para a mãe duas vezes.',
    itens: [
      'Vó, você é mãe em dobro: da minha mãe (do meu pai) e um pouquinho minha também. Feliz Dia das Mães!',
      'Seu colo tem cheiro de infância e gosto de bolo de domingo. Te amo, vó!',
      'Obrigado(a) por cada história, cada mimo e cada "leva um casaquinho". Feliz Dia das Mães, vovó!',
    ],
  },
  {
    id: 'clientes',
    rotulo: 'Clientes e equipe',
    titulo: 'Mensagens para clientes e equipe',
    descricao: 'Para empresas que querem homenagear clientes e colaboradoras.',
    itens: [
      'A todas as mães que fazem parte da nossa história: obrigado pela confiança e por inspirarem o nosso trabalho. Feliz Dia das Mães!',
      'Às mães da nossa equipe, que equilibram tantos papéis com tanto talento: hoje a homenagem é para vocês. Feliz Dia das Mães!',
      'Mães de sangue, de coração, de pet ou de consideração: hoje o dia é de vocês. Feliz Dia das Mães!',
    ],
  },
];
