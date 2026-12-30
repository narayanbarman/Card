import { StudyCard } from '../types/card';
import { BN_COMPUTER_ENV_CARDS } from './bn/computerEnv';
import { BN_ECONOMY_CARDS } from './bn/economy';
import { BN_ENGLISH_CARDS } from './bn/english';
import { BN_GEOGRAPHY_CARDS } from './bn/geography';
import { BN_HISTORY_CARDS } from './bn/history';
import { BN_MATH_REASONING_CARDS } from './bn/mathReasoning';
import { BN_POLITY_CARDS } from './bn/polity';
import { BN_SCIENCE_CARDS } from './bn/science';
import { BN_STATIC_GK_CARDS } from './bn/staticGk';
import { BN_WEST_BENGAL_CARDS } from './bn/westBengal';
import { BN_COMPUTER_ENV_MCQ } from './bn/mcq/computerEnvMcq';
import { BN_ECONOMY_MCQ } from './bn/mcq/economyMcq';
import { BN_ENGLISH_MCQ } from './bn/mcq/englishMcq';
import { BN_GEOGRAPHY_MCQ } from './bn/mcq/geographyMcq';
import { BN_HISTORY_MCQ } from './bn/mcq/historyMcq';
import { BN_MATH_REASONING_MCQ } from './bn/mcq/mathReasoningMcq';
import { BN_POLITY_MCQ } from './bn/mcq/polityMcq';
import { BN_SCIENCE_MCQ } from './bn/mcq/scienceMcq';
import { BN_STATIC_GK_MCQ } from './bn/mcq/staticGkMcq';
import { BN_WEST_BENGAL_MCQ } from './bn/mcq/westBengalMcq';
import { BN_COMPUTER_ENV_EXTRA } from './bn/extra/computerEnvExtra';
import { BN_ECONOMY_EXTRA } from './bn/extra/economyExtra';
import { BN_ENGLISH_EXTRA } from './bn/extra/englishExtra';
import { BN_GEOGRAPHY_EXTRA } from './bn/extra/geographyExtra';
import { BN_HISTORY_EXTRA } from './bn/extra/historyExtra';
import { BN_MATH_REASONING_EXTRA } from './bn/extra/mathReasoningExtra';
import { BN_POLITY_EXTRA } from './bn/extra/polityExtra';
import { BN_SCIENCE_EXTRA } from './bn/extra/scienceExtra';
import { BN_STATIC_GK_EXTRA } from './bn/extra/staticGkExtra';
import { BN_WEST_BENGAL_EXTRA } from './bn/extra/westBengalExtra';
import { BN_COMP_ENV_SUPER_1 } from './bn/super/computerEnv1';
import { BN_COMP_ENV_SUPER_2 } from './bn/super/computerEnv2';
import { BN_ECONOMY_SUPER_1 } from './bn/super/economy1';
import { BN_ECONOMY_SUPER_2 } from './bn/super/economy2';
import { BN_ENGLISH_SUPER_1 } from './bn/super/english1';
import { BN_ENGLISH_SUPER_2 } from './bn/super/english2';
import { BN_GEOGRAPHY_SUPER_1 } from './bn/super/geography1';
import { BN_GEOGRAPHY_SUPER_2 } from './bn/super/geography2';
import { BN_HISTORY_SUPER_1 } from './bn/super/history1';
import { BN_HISTORY_SUPER_2 } from './bn/super/history2';
import { BN_MATH_SUPER_1 } from './bn/super/mathReasoning1';
import { BN_MATH_SUPER_2 } from './bn/super/mathReasoning2';
import { BN_POLITY_SUPER_1 } from './bn/super/polity1';
import { BN_POLITY_SUPER_2 } from './bn/super/polity2';
import { BN_SCIENCE_SUPER_1 } from './bn/super/science1';
import { BN_SCIENCE_SUPER_2 } from './bn/super/science2';
import { BN_STATIC_SUPER_1 } from './bn/super/staticGk1';
import { BN_STATIC_SUPER_2 } from './bn/super/staticGk2';
import { BN_WB_SUPER_1 } from './bn/super/westBengal1';
import { BN_WB_SUPER_2 } from './bn/super/westBengal2';

function takeExact100(cards: StudyCard[], preserveLast = false): StudyCard[] {
  if (cards.length <= 100) return cards;
  if (preserveLast) {
    return [...cards.slice(0, 99), cards[cards.length - 1]];
  }
  return cards.slice(0, 100);
}

const BASE_1000: StudyCard[] = [
  ...takeExact100(BN_HISTORY_CARDS),
  ...takeExact100(BN_GEOGRAPHY_CARDS),
  ...takeExact100(BN_POLITY_CARDS),
  ...takeExact100(BN_WEST_BENGAL_CARDS),
  ...takeExact100(BN_SCIENCE_CARDS),
  ...takeExact100(BN_ECONOMY_CARDS),
  ...takeExact100(BN_STATIC_GK_CARDS),
  ...takeExact100(BN_MATH_REASONING_CARDS),
  ...takeExact100(BN_ENGLISH_CARDS),
  ...takeExact100(BN_COMPUTER_ENV_CARDS, true),
];

const EXTRA_1000_MCQ: StudyCard[] = [
  ...takeExact100(BN_HISTORY_MCQ),
  ...takeExact100(BN_GEOGRAPHY_MCQ),
  ...takeExact100(BN_POLITY_MCQ),
  ...takeExact100(BN_WEST_BENGAL_MCQ),
  ...takeExact100(BN_SCIENCE_MCQ),
  ...takeExact100(BN_ECONOMY_MCQ),
  ...takeExact100(BN_STATIC_GK_MCQ),
  ...takeExact100(BN_MATH_REASONING_MCQ),
  ...takeExact100(BN_ENGLISH_MCQ),
  ...takeExact100(BN_COMPUTER_ENV_MCQ),
];

const EXTRA_1000_CARDS: StudyCard[] = [
  ...takeExact100(BN_HISTORY_EXTRA),
  ...takeExact100(BN_GEOGRAPHY_EXTRA),
  ...takeExact100(BN_POLITY_EXTRA),
  ...takeExact100(BN_WEST_BENGAL_EXTRA),
  ...takeExact100(BN_SCIENCE_EXTRA),
  ...takeExact100(BN_ECONOMY_EXTRA),
  ...takeExact100(BN_STATIC_GK_EXTRA),
  ...takeExact100(BN_MATH_REASONING_EXTRA),
  ...takeExact100(BN_ENGLISH_EXTRA),
  ...takeExact100(BN_COMPUTER_ENV_EXTRA),
];

// Interleave super decks cleanly per subject wave so readers enjoy notes, MCQs, tricks & scratch cards right away
const SUPER_2000_CARDS: StudyCard[] = [
  ...takeExact100(BN_HISTORY_SUPER_1),
  ...takeExact100(BN_GEOGRAPHY_SUPER_1),
  ...takeExact100(BN_POLITY_SUPER_1),
  ...takeExact100(BN_WB_SUPER_1),
  ...takeExact100(BN_SCIENCE_SUPER_1),
  ...takeExact100(BN_ECONOMY_SUPER_1),
  ...takeExact100(BN_STATIC_SUPER_1),
  ...takeExact100(BN_MATH_SUPER_1),
  ...takeExact100(BN_ENGLISH_SUPER_1),
  ...takeExact100(BN_COMP_ENV_SUPER_1),
  ...takeExact100(BN_HISTORY_SUPER_2),
  ...takeExact100(BN_GEOGRAPHY_SUPER_2),
  ...takeExact100(BN_POLITY_SUPER_2),
  ...takeExact100(BN_WB_SUPER_2),
  ...takeExact100(BN_SCIENCE_SUPER_2),
  ...takeExact100(BN_ECONOMY_SUPER_2),
  ...takeExact100(BN_STATIC_SUPER_2),
  ...takeExact100(BN_MATH_SUPER_2),
  ...takeExact100(BN_ENGLISH_SUPER_2),
  ...takeExact100(BN_COMP_ENV_SUPER_2),
];

const COMBINED_RAW: StudyCard[] = [
  ...BASE_1000,
  ...EXTRA_1000_MCQ,
  ...EXTRA_1000_CARDS,
  ...SUPER_2000_CARDS,
];

export const ALL_CARDS: StudyCard[] = COMBINED_RAW.map((card, index) => ({
  ...card,
  id: index + 1,
}));

export const TOTAL_CARDS = ALL_CARDS.length;
