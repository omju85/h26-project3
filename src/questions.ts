export type Question = {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
};

export const questions: Question[] = [
  {
    id: 1,
    question: "Í Dungeons & Dragons, hver er sigurvegarinn?",
    options: [
      "Besti spilarinn",
      "Sterkasti spilarinn",
      "Valorie",
      "Allir vinna af því það er svo gaman",
    ],
    correctIndex: 3,
  },
  {
    id: 2,
    question:
      'Í Hitchhiker\'s Guide er ofurtalva beðin um að koma með svar við spurningunni um "Ultimate Question of Life, the Universe, and Everything." Hvað er svarið?',
    options: [
      "Að halda jólin",
      "Kjósa skaltu sjálfstæðisflokkinn!",
      "42",
      "Valorie",
    ],
    correctIndex: 2,
  },
  {
    id: 3,
    question:
      "Í biblíunni er sagt að þegar að Guð skapaði heiminn þá hafi hann búið til ákveðið fyrirbæri í sinni mynd. Hvaða fyrirbæri er það?",
    options: ["Mankind", "Valorie", "Regnboga", "Jólin"],
    correctIndex: 0,
  },
  {
    id: 4,
    question:
      "Í heimspeki Nietzsche þá er Ofurmenið a central figure, hver er Ofurmenið?",
    options: [
      "Valorie",
      "Sá einstaklingur sem stýrir sínum eigin örlögum",
      "Arnold Schwarzenegger",
      "Neo from the Matrix",
    ],
    correctIndex: 1,
  },
  {
    id: 5,
    question:
      "Í hinum mjög svo skemmda hausnum á Ómari, hver er my sistha from anotha motha",
    options: ["Rihanna", "Valorie", "Cleopatra VII", "Jane Eyre"],
    correctIndex: 1,
  },
];
