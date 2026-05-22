"use client";

import { useCreateStore } from "@/lib/store";
import { StepLayout } from "@/components/ui/StepLayout";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { LivePreview } from "@/components/preview/LivePreview";
import { CheckoutScreen } from "@/components/create/CheckoutScreen";
import { PhotoUpload } from "@/components/create/PhotoUpload";
import { cn } from "@/lib/utils";
import type { RelationshipStatus } from "@/lib/types";
import { ChevronRight } from "lucide-react";

const STATUS_OPTIONS: { value: RelationshipStatus; label: string }[] = [
  { value: "namorando", label: "Namorando 💕" },
  { value: "noivos", label: "Noivos 💍" },
  { value: "casados", label: "Casados 👫" },
  { value: "ficando", label: "Ficando 😊" },
  { value: "distancia", label: "À distância ✈️" },
];

export function CreateFlow() {
  const {
    step,
    basics,
    story,
    personality,
    setBasics,
    setStory,
    setPersonality,
    nextStep,
    prevStep,
    getProgress,
  } = useCreateStore();

  const progress = getProgress();

  const renderFooter = (canContinue = true) => (
    <Button onClick={nextStep} disabled={!canContinue}>
      Continuar
      <ChevronRight className="w-5 h-5" />
    </Button>
  );

  const preview = <LivePreview compact />;

  if (step === "checkout") {
    return <CheckoutScreen />;
  }

  if (step === "preview") {
    return <CheckoutScreen previewMode />;
  }

  if (step === "basics") {
    const valid =
      basics.partner1Name.trim() &&
      basics.partner2Name.trim() &&
      basics.relationshipDate;
    return (
      <StepLayout
        progress={progress}
        title="Vamos começar com o básico"
        subtitle="Conte quem são vocês — isso personaliza toda a retrospectiva."
        onBack={() => window.history.back()}
        footer={renderFooter(!!valid)}
        preview={preview}
      >
        <div className="space-y-4">
          <Input
            label="Seu nome"
            placeholder="Ex: Lucas"
            value={basics.partner1Name}
            onChange={(e) => setBasics({ partner1Name: e.target.value })}
          />
          <Input
            label="Nome do(a) parceiro(a)"
            placeholder="Ex: Marina"
            value={basics.partner2Name}
            onChange={(e) => setBasics({ partner2Name: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Seu apelido (opcional)"
              placeholder="Lu"
              value={basics.nickname1}
              onChange={(e) => setBasics({ nickname1: e.target.value })}
            />
            <Input
              label="Apelido dele(a)"
              placeholder="Mari"
              value={basics.nickname2}
              onChange={(e) => setBasics({ nickname2: e.target.value })}
            />
          </div>
          <Input
            label="Quando se conheceram?"
            type="date"
            value={basics.metDate}
            onChange={(e) => setBasics({ metDate: e.target.value })}
          />
          <Input
            label="Data do namoro"
            type="date"
            value={basics.relationshipDate}
            onChange={(e) => setBasics({ relationshipDate: e.target.value })}
          />
          <Input
            label="Cidade"
            placeholder="Ex: São Paulo"
            value={basics.city}
            onChange={(e) => setBasics({ city: e.target.value })}
          />
          <div>
            <p className="text-sm text-white/60 font-medium mb-2">
              Status do relacionamento
            </p>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setBasics({ status: opt.value })}
                  className={cn(
                    "px-4 py-2.5 rounded-full text-sm transition-all",
                    basics.status === opt.value
                      ? "btn-primary text-white"
                      : "glass text-white/70"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:hidden mt-4">
          <LivePreview />
        </div>
      </StepLayout>
    );
  }

  const storySteps: Record<
    string,
    { field: keyof typeof story; title: string; subtitle: string; placeholder: string }
  > = {
    "story-met": {
      field: "howMet",
      title: "Como vocês se conheceram?",
      subtitle: "Conte essa história do jeito que lembram — sem pressa.",
      placeholder: "Foi numa festa de amigo em comum, quando...",
    },
    "story-moment": {
      field: "bestMoment",
      title: "Qual foi o momento mais marcante?",
      subtitle: "Aquele instante que vocês nunca esquecem.",
      placeholder: "Nossa primeira viagem juntos, quando...",
    },
    "story-challenge": {
      field: "challenge",
      title: "Qual dificuldade vocês superaram juntos?",
      subtitle: "Mostra a força do relacionamento de vocês.",
      placeholder: "Passamos por um período difícil quando...",
    },
    "story-love": {
      field: "whatILove",
      title: "O que você mais ama nessa pessoa?",
      subtitle: "Pode ser sério, engraçado ou os dois.",
      placeholder: "Amo o jeito que ela ri das minhas piadas ruins...",
    },
    "story-song": {
      field: "song",
      title: "Qual música representa vocês?",
      subtitle: "A trilha sonora do casal.",
      placeholder: "Perfect — Ed Sheeran",
    },
    "story-trip": {
      field: "trip",
      title: "Qual viagem marcou vocês?",
      subtitle: "Um lugar que virou especial.",
      placeholder: "Nossa viagem para Gramado no inverno...",
    },
    "story-memory": {
      field: "memory",
      title: "Qual memória nunca esquecem?",
      subtitle: "Pode ser pequena — as melhores geralmente são.",
      placeholder: "Aquele dia chuvoso que ficamos em casa fazendo...",
    },
  };

  if (step in storySteps) {
    const cfg = storySteps[step];
    return (
      <StepLayout
        progress={progress}
        title={cfg.title}
        subtitle={cfg.subtitle}
        onBack={prevStep}
        footer={renderFooter(true)}
        preview={preview}
      >
        <Textarea
          placeholder={cfg.placeholder}
          value={story[cfg.field]}
          onChange={(e) => setStory({ [cfg.field]: e.target.value })}
          rows={5}
        />
        <p className="text-xs text-white/30 mt-2">
          Opcional — quanto mais detalhes, mais bonita fica a narrativa ✨
        </p>
        <div className="lg:hidden mt-4">
          <LivePreview />
        </div>
      </StepLayout>
    );
  }

  if (step === "photos") {
    return (
      <StepLayout
        progress={progress}
        title="Adicione suas fotos"
        subtitle="Até 20 fotos. Veja sua retrospectiva ganhar vida em tempo real."
        onBack={prevStep}
        footer={renderFooter(true)}
        preview={preview}
      >
        <PhotoUpload />
        <div className="lg:hidden mt-4">
          <LivePreview />
        </div>
      </StepLayout>
    );
  }

  const personalitySteps: Record<
    string,
    {
      field: keyof typeof personality;
      title: string;
      subtitle: string;
      options: string[];
    }
  > = {
    "personality-apologizes": {
      field: "apologizesFirst",
      title: "Quem pede desculpas primeiro?",
      subtitle: "Seja honesto(a) 😄",
      options: ["Eu", "Ele(a)", "Os dois ao mesmo tempo", "Ninguém pede 😅"],
    },
    "personality-reply": {
      field: "slowReplier",
      title: "Quem demora mais pra responder?",
      subtitle: "Aquela mensagem visualizada há 3 horas...",
      options: ["Eu", "Ele(a)", "Depende do dia", "Respondemos na hora"],
    },
    "personality-movie": {
      field: "picksMovie",
      title: "Quem escolhe o filme?",
      subtitle: "Netflix ou discussão?",
      options: ["Eu", "Ele(a)", "Votação", "Assistimos o que aparecer"],
    },
    "personality-jealous": {
      field: "moreJealous",
      title: "Quem é mais ciumento(a)?",
      subtitle: "Sem julgamentos 💕",
      options: ["Eu", "Ele(a)", "Os dois", "Nenhum"],
    },
    "personality-loves": {
      field: "lovesMore",
      title: "Quem ama mais? 😅",
      subtitle: "A pergunta clássica dos casais.",
      options: ["Eu", "Ele(a)", "Os dois igual", "Impossível medir"],
    },
    "personality-safe": {
      field: "arrivedSafe",
      title: 'Quem fala "chegou bem?" mais vezes?',
      subtitle: "O cuidado que demonstra amor.",
      options: ["Eu", "Ele(a)", "Os dois", "Esquecemos sempre 😂"],
    },
    "personality-reels": {
      field: "sendsReels",
      title: "Quem manda mais reels?",
      subtitle: "A linguagem do amor moderno.",
      options: ["Eu", "Ele(a)", "Empate", "Mandamos demais"],
    },
  };

  if (step in personalitySteps) {
    const cfg = personalitySteps[step];
    return (
      <StepLayout
        progress={progress}
        title={cfg.title}
        subtitle={cfg.subtitle}
        onBack={prevStep}
        footer={renderFooter(!!personality[cfg.field])}
        preview={preview}
      >
        <div className="space-y-3">
          {cfg.options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                setPersonality({ [cfg.field]: opt });
                setTimeout(nextStep, 300);
              }}
              className={cn(
                "w-full p-4 rounded-2xl text-left text-base transition-all",
                personality[cfg.field] === opt
                  ? "btn-primary text-white"
                  : "glass hover:bg-white/10"
              )}
            >
              {opt}
            </button>
          ))}
        </div>
        <div className="lg:hidden mt-4">
          <LivePreview />
        </div>
      </StepLayout>
    );
  }

  return null;
}
