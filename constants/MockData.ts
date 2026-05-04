export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
};

export type Module = {
  id: string;
  title: string;
  description: string;
  icon: any; // using any for icon names for now
  xpReward: number;
  content: string; // Markdown or plain text
  quiz: QuizQuestion[];
};

export const MockModules: Module[] = [
  {
    id: 'mod1',
    title: 'Fisiopatologia do IAM',
    description: 'Entenda o que acontece no músculo cardíaco.',
    icon: 'heart-pulse', // MaterialCommunityIcons
    xpReward: 100,
    content: 'O Infarto Agudo do Miocárdio (IAM) ocorre quando há a interrupção do fluxo sanguíneo para uma parte do coração, causando isquemia e, eventualmente, necrose do tecido muscular (miocárdio). A causa mais comum é a ruptura de uma placa aterosclerótica seguida da formação de um trombo.',
    quiz: [
      {
        id: 'q1',
        question: 'Qual é a principal causa do Infarto Agudo do Miocárdio?',
        options: [
          'Efeito adverso de medicamentos',
          'Ruptura de placa aterosclerótica com trombose',
          'Aumento repentino da pressão arterial',
          'Infecção viral no coração'
        ],
        correctAnswerIndex: 1,
        explanation: 'A ruptura de uma placa de ateroma nas coronárias leva à formação de um trombo, ocluindo o vaso.'
      }
    ]
  },
  {
    id: 'mod2',
    title: 'Protocolo MONA',
    description: 'A conduta inicial essencial.',
    icon: 'medical-bag',
    xpReward: 150,
    content: 'O mnemônico MONA orienta a conduta inicial no IAM:\n- Morfina: controle da dor e ansiedade.\n- Oxigênio: se saturação < 90%.\n- Nitrato: vasodilatação coronariana.\n- Aspirina: antiagregante plaquetário.',
    quiz: [
      {
        id: 'q2',
        question: 'No protocolo MONA, quando o Oxigênio é indicado?',
        options: [
          'Para todos os pacientes',
          'Apenas se houver febre',
          'Se a saturação de O2 estiver menor que 90%',
          'Apenas se o paciente estiver inconsciente'
        ],
        correctAnswerIndex: 2,
        explanation: 'As diretrizes atuais recomendam O2 apenas se a saturação estiver baixa (geralmente < 90%) ou em caso de desconforto respiratório grave, pois o excesso de O2 pode causar vasoconstrição.'
      }
    ]
  },
  {
    id: 'mod3',
    title: 'Leitura de ECG Básico',
    description: 'Identificando o supra de ST.',
    icon: 'waveform',
    xpReward: 200,
    content: 'No eletrocardiograma (ECG), o supradesnivelamento do segmento ST indica injúria transmural, frequentemente um IAM em curso que necessita de reperfusão imediata (trombólise ou angioplastia).',
    quiz: [
      {
        id: 'q3',
        question: 'O que o supradesnivelamento de ST (Supra de ST) no ECG sugere num quadro agudo?',
        options: [
          'Isquemia subendocárdica crônica',
          'Sobrecarga ventricular esquerda',
          'Infarto agudo com oclusão total da artéria',
          'Pericardite antiga'
        ],
        correctAnswerIndex: 2,
        explanation: 'O Supra de ST sugere oclusão total e aguda de uma artéria coronária, exigindo terapia de reperfusão de emergência.'
      }
    ]
  }
];

export const MockLeaderboard = [
  { id: '1', name: 'Ana Silva', xp: 1250, rank: 1, avatar: 'face-woman' },
  { id: '2', name: 'Você', xp: 0, rank: 2, avatar: 'account-circle' },
  { id: '3', name: 'Carlos Mendes', xp: 800, rank: 3, avatar: 'face-man' },
  { id: '4', name: 'Julia Costa', xp: 600, rank: 4, avatar: 'face-woman' },
];

export const AchievementsList = [
  { id: 'a1', title: 'Primeiro Plantão', description: 'Complete o primeiro módulo.', icon: 'medal-outline' },
  { id: 'a2', title: 'Mestre do MONA', description: 'Acerte todas do quiz de MONA.', icon: 'shield-check' },
  { id: 'a3', title: 'Olho de Águia', description: 'Identifique o Supra de ST.', icon: 'eye' },
];
