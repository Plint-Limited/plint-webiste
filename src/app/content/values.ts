export interface CoreValue {
  readonly name: string;
  readonly description: string;
}

export const coreValues: readonly CoreValue[] = [
  {
    name: 'Integrity',
    description: 'We believe in honesty, transparency, and doing what is right.',
  },
  {
    name: 'Excellence',
    description:
      'We pursue quality, professionalism, and continuous improvement in everything we undertake.',
  },
  {
    name: 'Innovation',
    description: 'We embrace new ideas, creative thinking, and opportunities for positive change.',
  },
  {
    name: 'Responsibility',
    description: 'We value accountability and recognise the importance of responsible decisions.',
  },
  {
    name: 'Trust',
    description: 'We value relationships built on reliability, mutual respect, and confidence.',
  },
  {
    name: 'Growth',
    description: 'We believe in continuous development, learning, and building for the future.',
  },
];
