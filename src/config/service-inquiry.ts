import { site, type ServiceTopic } from "./site";

type Question = { label: string; summary: string; options: string[]; required?: boolean };
type Inquiry = { heading: string; intro: string; questions: Question[]; detailHint: string };

export const serviceInquiries: Record<ServiceTopic, Inquiry> = {
  opening: {
    heading: "Vamos tirar sua empresa do papel?",
    intro: "Conte em que etapa você está para a SL orientar o próximo passo da abertura.",
    questions: [
      { label: "Em que etapa você está?", summary: "Etapa", required: true, options: ["Ainda estou planejando", "Já defini a atividade", "Já comecei a abertura", "Preciso de orientação"] },
      { label: "Qual é a atividade do negócio?", summary: "Atividade", options: ["Comércio", "Prestação de serviços", "Indústria", "Outra ou ainda não defini"] },
    ],
    detailHint: "Ex.: quero abrir uma loja e preciso definir o melhor enquadramento tributário.",
  },
  accounting: {
    heading: "Que apoio contábil você precisa?",
    intro: "Informe o que deseja resolver para a equipe SL preparar o atendimento ideal.",
    questions: [
      { label: "Com o que podemos ajudar?", summary: "Necessidade", required: true, options: ["Contabilidade mensal", "Fiscal e tributário", "Departamento pessoal", "Imposto de Renda", "Regularização ou outra demanda"] },
      { label: "Para quem é o atendimento?", summary: "Perfil", options: ["Pessoa física", "MEI", "Empresa", "Associação, igreja ou escola", "Ainda não sei"] },
    ],
    detailHint: "Ex.: já tenho um contador e quero migrar para uma contabilidade mais estratégica.",
  },
  coworking: {
    heading: "Qual espaço funciona pra você?",
    intro: "Informe o que procura. A SL confirma as opções disponíveis pelo WhatsApp.",
    questions: [
      { label: "O que você quer consultar?", summary: "Interesse", required: true, options: ["Endereço fiscal", "Sala de reunião", "Quero conhecer as opções"] },
      { label: "Quando você precisa?", summary: "Prazo", options: ["Nesta semana", "Neste mês", "Estou pesquisando"] },
    ],
    detailHint: "Ex.: sala de reunião para 6 pessoas na próxima quinta-feira à tarde.",
  },
  consulting: {
    heading: "Como a SL pode apoiar sua gestão?",
    intro: "Compartilhe o principal desafio da sua empresa para direcionarmos a consultoria.",
    questions: [
      { label: "Qual é o foco principal?", summary: "Foco", required: true, options: ["Planejamento tributário", "Organização financeira", "Estruturação para crescimento", "Diagnóstico geral do negócio"] },
      { label: "Momento atual da empresa", summary: "Momento", options: ["Operação em expansão", "Reestruturação interna", "Novo projeto ou filial", "Ainda estou avaliando"] },
    ],
    detailHint: "Ex.: quero revisar minha carga tributária e estruturar indicadores mensais.",
  },
};

export function serviceInquiryMessage(topic: ServiceTopic, answers: string[], unit: string, details: string) {
  const lines = serviceInquiries[topic].questions.flatMap((question, index) =>
    question.options.includes(answers[index]) ? [`• ${question.summary}: ${answers[index]}`] : [],
  );
  if (site.units.some(item => item.city === unit)) lines.push(`• Unidade de interesse: ${unit}`);
  const note = details.trim().replace(/\s+/g, " ").slice(0, 300);
  if (note) lines.push(`• Detalhes: ${note}`);
  return [site.messages[topic], ...(lines.length ? ["", ...lines] : [])].join("\n");
}
