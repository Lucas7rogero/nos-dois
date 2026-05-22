import type {
  CoupleBasics,
  CouplePersonality,
  CoupleStory,
  GeneratedContent,
} from "./types";
import { getTimeTogether } from "./utils";

export function generateNarrative(
  basics: CoupleBasics,
  story: CoupleStory,
  personality: CouplePersonality
): GeneratedContent {
  const p1 = basics.partner1Name || "Você";
  const p2 = basics.partner2Name || "Seu amor";
  const n1 = basics.nickname1 || p1;
  const n2 = basics.nickname2 || p2;
  const city = basics.city ? ` em ${basics.city}` : "";
  const { totalDays, years, months } = getTimeTogether(basics.relationshipDate);

  const timeLabel =
    years > 0
      ? `${years} ${years === 1 ? "ano" : "anos"}${months > 0 ? ` e ${months} ${months === 1 ? "mês" : "meses"}` : ""}`
      : totalDays > 0
        ? `${totalDays} dias`
        : "um começo lindo";

  const coverTitle = `${n1} & ${n2}`;
  const subtitle = `Uma história escrita${city} · ${timeLabel} de amor`;

  const chapters = [
    {
      title: "O começo de tudo",
      content: story.howMet
        ? `Entre conversas aleatórias e olhares que diziam mais do que palavras, ${n1} e ${n2} se encontraram. ${story.howMet}`
        : `Entre conversas aleatórias, saudades inesperadas e momentos inesquecíveis, ${n1} e ${n2} transformaram pequenos detalhes em uma história única.`,
    },
    {
      title: "O momento que mudou tudo",
      content: story.bestMoment
        ? `Há momentos que ficam gravados no coração. Para vocês, foi assim: ${story.bestMoment}`
        : `Alguns momentos não precisam de palavras — só de quem estava ao lado. Esse foi um deles.`,
    },
    {
      title: "Juntos, mais fortes",
      content: story.challenge
        ? `Nem sempre foi fácil. Mas vocês provaram que amor de verdade supera: ${story.challenge}`
        : `Cada desafio que vocês enfrentaram juntos só provou que escolher um ao outro, todos os dias, vale a pena.`,
    },
    {
      title: "O que o coração sabe",
      content: story.whatILove
        ? `${story.whatILove}`
        : `O que ${n2} tem de especial não cabe em uma frase — mas cabe em cada gesto, em cada "bom dia" e em cada silêncio confortável.`,
    },
    {
      title: "A trilha sonora de vocês",
      content: story.song
        ? `Quando ${story.song} toca, não é só música — é memória, é vocês dois, é casa.`
        : `Toda história de amor tem uma música. A de vocês toca no coração.`,
    },
    {
      title: "Lugares que viraram lar",
      content: story.trip
        ? `${story.trip}`
        : `Os melhores destinos não estão no mapa — estão onde vocês estão juntos.`,
    },
    {
      title: "Para nunca esquecer",
      content: story.memory
        ? `${story.memory}`
        : `Algumas memórias não precisam de foto. Elas vivem em cada risada, em cada abraço apertado.`,
    },
  ].filter((c) => c.content.length > 20);

  const stats = [
    {
      label: "Tempo juntos",
      value: timeLabel,
      emoji: "💫",
    },
    {
      label: "Quem pede desculpas primeiro",
      value: personality.apologizesFirst || "Os dois, quase ao mesmo tempo",
      emoji: "🤝",
    },
    {
      label: "Quem demora pra responder",
      value: personality.slowReplier || "Depende do dia",
      emoji: "📱",
    },
    {
      label: "Quem escolhe o filme",
      value: personality.picksMovie || "Votação democrática",
      emoji: "🎬",
    },
    {
      label: "Quem manda mais reels",
      value: personality.sendsReels || "Empate técnico",
      emoji: "📲",
    },
    {
      label: "Discussões que viraram saudade",
      value: "97% em menos de 2 horas",
      emoji: "💕",
    },
  ];

  const shareableQuotes = [
    `Entre ${n1} e ${n2}, o ordinário virou extraordinário.`,
    `${totalDays > 0 ? `${totalDays} dias` : "Cada dia"} de escolher um ao outro de novo.`,
    story.song
      ? `A trilha de vocês: ${story.song}`
      : "Algumas histórias não precisam de final — só de continuar.",
    `Amor não é perfeito. É ${n1} e ${n2}, juntos.`,
  ];

  const finalMessage = `Essa retrospectiva é só um pedaço de algo muito maior: a história de ${n1} e ${n2}. Que cada capítulo que ainda virá seja tão bonito quanto os que já viveram. Com amor, sempre. 💕`;

  return {
    coverTitle,
    subtitle,
    chapters,
    stats,
    shareableQuotes,
    finalMessage,
  };
}
