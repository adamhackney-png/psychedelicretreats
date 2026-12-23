export interface QuizQuestion {
  id: string;
  question: string;
  options: { value: string; label: string }[];
}

/** Every answer changes the results. Don't add a question the listings can't answer. */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'kind',
    question: 'What kind of retreat?',
    options: [
      { value: 'psilocybin', label: 'Psilocybin' },
      { value: 'ayahuasca', label: 'Ayahuasca' },
      { value: 'san-pedro-and-other', label: 'San Pedro and other plant medicines' },
      { value: 'breathwork', label: 'Breathwork, no substances' },
      { value: 'any', label: 'Not sure yet' },
    ],
  },
  {
    id: 'destination',
    question: 'Where would you go?',
    options: [
      { value: 'Netherlands', label: 'Netherlands' },
      { value: 'Jamaica', label: 'Jamaica' },
      { value: 'Peru', label: 'Peru' },
      { value: 'United States', label: 'Oregon, USA' },
      { value: 'Australia', label: 'Stay in Australia (breathwork only)' },
      { value: 'any', label: 'Anywhere' },
    ],
  },
  {
    id: 'budget',
    question: 'What could you spend on the retreat itself, before flights?',
    options: [
      { value: '1500', label: 'Under A$1,500' },
      { value: '3000', label: 'Under A$3,000' },
      { value: '6000', label: 'Under A$6,000' },
      { value: '10000', label: 'Under A$10,000' },
      { value: 'any', label: "I'm flexible" },
    ],
  },
  {
    id: 'matters',
    question: 'What do you most want an operator to be open about?',
    options: [
      { value: '1', label: 'Medical screening' },
      { value: '3', label: 'What happens in an emergency' },
      { value: '0', label: 'Their legal basis' },
      { value: '2', label: 'Who the facilitators are' },
      { value: '4', label: 'Reviews that are not on their own site' },
      { value: 'any', label: 'All of it equally' },
    ],
  },
];
