import {lessonHintExamples,newLessonHintStudyItems,lessonHintRu} from "./lesson-hint-card-content.ts";
import {pastFormExamples,pastFormRu} from "./past-form-card-content.ts";
import {presentFormExamples,presentFormStudyItems,presentFormRu} from "./present-form-card-content.ts";
import {schoolFriendChunks,schoolFriendExamples,schoolFriendStudyItems,schoolFriendRu} from "./school-friend-card-content.ts";
import {recognisableExamples,recognisableStudyItems,recognisableRu} from "./recognisable-words.ts";
import {schoolActionChunks,schoolActionExamples,schoolActionStudyItems,schoolActionRu} from "./school-action-card-content.ts";
import {schoolRequestChunks,schoolRequestExamples,schoolRequestStudyItems,schoolRequestRu} from "./school-request-card-content.ts";
import {readingContrastChunks,readingContrastExamples,readingContrastStudyItems,readingContrastRu} from "./reading-contrast-card-content.ts";
import {shoppingServiceChunks,shoppingServiceExamples,shoppingServiceStudyItems,shoppingServiceRu} from "./shopping-service-card-content.ts";
import {actionChangeChunks,actionChangeExamples,actionChangeStudyItems,actionChangeRu} from "./action-change-card-content.ts";
import {studyDecisionChunks,studyDecisionExamples,studyDecisionStudyItems,studyDecisionRu} from "./study-decision-card-content.ts";
import {relationsChunks,relationsExamples,relationsStudyItems,relationsRu} from "./relations-card-content.ts";
import {cooperationChunks,cooperationExamples,cooperationStudyItems,cooperationRu} from "./cooperation-card-content.ts";
import {movementTravelChunks,movementTravelExamples,movementTravelStudyItems,movementTravelRu} from "./movement-travel-card-content.ts";
import {homeTechChunks,homeTechExamples,homeTechStudyItems,homeTechRu} from "./home-tech-card-content.ts";
import {healthBodyExamples,healthBodyStudyItems,healthBodyRu} from "./health-body-card-content.ts";
import {foodExpansionExamples,foodExpansionStudyItems,foodExpansionRu} from "./food-expansion-card-content.ts";
import {spatialChunks,spatialExamples,spatialStudyItems,spatialRu} from "./spatial-card-content.ts";
import {calendarOrderCardExamples,calendarOrderCardStudyItems,calendarOrderCardRu} from "./calendar-order-card-content.ts";
import {colorCardExamples,colorCardStudyItems,colorCardRu} from "./color-card-content.ts";
import {shopCafeChunks,shopCafeExamples,shopCafeStudyItems,shopCafeRu} from "./shop-cafe-card-content.ts";
import {meetingChunks,meetingExamples,meetingStudyItems,meetingRu} from "./meeting-card-content.ts";
import {smallTalkChunks,smallTalkExamples,smallTalkStudyItems,smallTalkRu} from "./small-talk-card-content.ts";
import {everydayRequestChunks,everydayRequestExamples,everydayRequestStudyItems,everydayRequestRu} from "./everyday-request-card-content.ts";
import {politenessChunks,politenessExamples,politenessStudyItems,politenessRu} from "./politeness-card-content.ts";
import {greetingChunks,greetingExamples,greetingStudyItems,greetingRu} from "./greeting-card-content.ts";
import {legacyExamples,legacyExampleRu} from "./legacy-example-repairs.ts";
import {supplementaryWordExamples,supplementaryWordStudyItems,supplementaryWordRu} from "./supplementary-word-card-content.ts";
import {nounMorphologyExamples,nounMorphologyStudyItems,nounMorphologyRu} from "./noun-card-morphology.ts";
import { ru } from "./locale/ru.ts";
import {foodExamples,foodStudyItems,foodCardRu} from "./food-cards.ts";
import {bodyExamples,bodyStudyItems,bodyCardRu} from "./body-cards.ts";
import {homeExamples,homeStudyItems,homeCardRu} from "./home-cards.ts";
import {familyChunks,familyExamples,familyStudyItems,familyCardRu} from "./family-cards.ts";
import {timeDayChunks,timeDayExamples,timeDayStudyItems,timeDayRu} from "./time-day.ts";
import {readingChunks,readingExamples,readingStudyItems,readingRu} from "./reading-cards.ts";
import { vocabularyChunks, vocabularyExamples, vocabularyRu, vocabularyStudyItems } from "./gramatica-vocabulary-pack.ts";
import { grammarBlocks, grammarCanDos, grammarChunks, grammarCourses, grammarDefinitions, grammarExamples, grammarFlows, grammarItems, grammarLessons, grammarLevels, grammarRu, grammarStudyItems, grammarTargets, grammarUnits, grammarUses } from "./gramatica-ativa-pack.ts";
import {
  canDos,
  chunks,
  contentBlocks,
  courses,
  examples,
  exerciseDefinitions,
  exerciseItems,
  exerciseUses,
  flows,
  knowledgeTargets,
  lessons,
  levels,
  studyItems,
  units,
} from "./first-vertical-slice/l1.ts";
import type { CanonicalEntity, ContentPack } from "./types.ts";
import {
  extraCanDos,
  extraChunks,
  extraContentBlocks,
  extraExamples,
  extraExerciseItems,
  extraExerciseUses,
  extraFlows,
  extraKnowledgeTargets,
  extraLessons,
  extraStudyItems,
  routeExtensionRu,
} from "./first-vertical-slice/route-extension.ts";

const fullLessons = [...lessons, ...extraLessons];
const fullCanDos = [...canDos, ...extraCanDos];
const fullChunks = [...chunks, ...extraChunks];
const fullKnowledgeTargets = [...knowledgeTargets, ...extraKnowledgeTargets];
const fullExamples = [...examples, ...extraExamples];
const fullStudyItems = [...studyItems, ...extraStudyItems];
const fullContentBlocks = [...contentBlocks, ...extraContentBlocks];
const fullExerciseItems = [...exerciseItems, ...extraExerciseItems];
const fullExerciseUses = [...exerciseUses, ...extraExerciseUses];
const fullFlows = [...flows, ...extraFlows];
const fullUnits = units.map((unit) => ({ ...unit, lessonIds: fullLessons.filter((lesson) => lesson.lessonType === "route").map((lesson) => lesson.id), primaryCanDoIds: fullCanDos.filter((canDo) => !canDo.id.includes("checkpoint")).map((canDo) => canDo.id), checkpointId: "checkpoint:a1-1:new-room" }));
const fullLevels = levels.map((level) => ({ ...level, completionCanDoIds: fullCanDos.map((canDo) => canDo.id) }));

const canonicalEntities: CanonicalEntity[] = [
  ...lessonHintExamples,...newLessonHintStudyItems,
  ...nounMorphologyExamples,...nounMorphologyStudyItems,
  ...supplementaryWordExamples,...supplementaryWordStudyItems,
  ...legacyExamples,
  ...foodExamples,...foodStudyItems,...bodyExamples,...bodyStudyItems,...homeExamples,...homeStudyItems,
  ...familyChunks,...familyExamples,...familyStudyItems,
  ...timeDayChunks,...timeDayExamples,...timeDayStudyItems,
  ...readingChunks,...readingExamples,...readingStudyItems,
  ...vocabularyChunks, ...vocabularyExamples, ...vocabularyStudyItems,
  ...grammarCourses, ...grammarLevels, ...grammarUnits, ...grammarCanDos, ...grammarTargets,
  ...grammarChunks, ...grammarExamples, ...grammarStudyItems, ...grammarBlocks, ...grammarDefinitions, ...grammarItems, ...grammarLessons,
  ...courses,
  ...fullLevels,
  ...fullUnits,
  ...fullCanDos,
  ...fullKnowledgeTargets,
  ...fullChunks,
  ...fullExamples,
  ...fullStudyItems,
  ...fullContentBlocks,
  ...exerciseDefinitions,
  ...fullExerciseItems,
  ...fullLessons,
  ...greetingChunks,...greetingExamples,...greetingStudyItems,
  ...politenessChunks,...politenessExamples,...politenessStudyItems,
  ...everydayRequestChunks,...everydayRequestExamples,...everydayRequestStudyItems,
  ...smallTalkChunks,...smallTalkExamples,...smallTalkStudyItems,
  ...meetingChunks,...meetingExamples,...meetingStudyItems,
  ...shopCafeChunks,...shopCafeExamples,...shopCafeStudyItems,
  ...colorCardExamples,...colorCardStudyItems,
  ...calendarOrderCardExamples,...calendarOrderCardStudyItems,
  ...spatialChunks,...spatialExamples,...spatialStudyItems,
  ...foodExpansionExamples,...foodExpansionStudyItems,
  ...healthBodyExamples,...healthBodyStudyItems,
  ...homeTechChunks,...homeTechExamples,...homeTechStudyItems,
  ...movementTravelChunks,...movementTravelExamples,...movementTravelStudyItems,
  ...cooperationChunks,...cooperationExamples,...cooperationStudyItems,
  ...relationsChunks,...relationsExamples,...relationsStudyItems,
  ...studyDecisionChunks,...studyDecisionExamples,...studyDecisionStudyItems,
  ...actionChangeChunks,...actionChangeExamples,...actionChangeStudyItems,
  ...shoppingServiceChunks,...shoppingServiceExamples,...shoppingServiceStudyItems,
  ...readingContrastChunks,...readingContrastExamples,...readingContrastStudyItems,
  ...schoolRequestChunks,...schoolRequestExamples,...schoolRequestStudyItems,
  ...schoolActionChunks,...schoolActionExamples,...schoolActionStudyItems,
  ...schoolFriendChunks,...schoolFriendExamples,...schoolFriendStudyItems,
  ...presentFormExamples,...presentFormStudyItems,
  ...pastFormExamples,
  ...recognisableExamples,...recognisableStudyItems,
];

const revisionedEntities = [...canonicalEntities, ...fullFlows, ...grammarFlows];

export const firstVerticalSliceContentPack: ContentPack = {
  manifest: {
    manifestVersion: "first-vertical-slice.1",
    generatedAt: "2026-08-11T00:00:00.000Z",
    schemaVersions: { content: 1, lessonFlow: 1 },
    entityRevisions: Object.fromEntries(
      revisionedEntities.map((entity) => [entity.id, entity.contentRevision]),
    ),
  },
  publishedPresentationProfileIds: ["adult"],
  locales: { ru: { ...ru, ...routeExtensionRu, ...grammarRu, ...vocabularyRu,...readingRu,...timeDayRu,...familyCardRu,...foodCardRu,...bodyCardRu,...homeCardRu,...legacyExampleRu,...supplementaryWordRu,...nounMorphologyRu,...greetingRu,...politenessRu,...everydayRequestRu,...smallTalkRu,...meetingRu,...shopCafeRu,...colorCardRu,...calendarOrderCardRu,...spatialRu,...foodExpansionRu,...healthBodyRu,...homeTechRu,...movementTravelRu,...cooperationRu,...relationsRu,...studyDecisionRu,...actionChangeRu,...shoppingServiceRu,...readingContrastRu,...schoolRequestRu,...schoolActionRu,...schoolFriendRu,...presentFormRu,...pastFormRu,...lessonHintRu,...recognisableRu } },
  courses: [...courses, ...grammarCourses],
  levels: [...fullLevels, ...grammarLevels],
  units: [...fullUnits, ...grammarUnits],
  canDos: [...fullCanDos, ...grammarCanDos],
  knowledgeTargets: [...fullKnowledgeTargets, ...grammarTargets],
  chunks: [...fullChunks, ...grammarChunks, ...vocabularyChunks,...readingChunks,...timeDayChunks,...familyChunks,...greetingChunks,...politenessChunks,...everydayRequestChunks,...smallTalkChunks,...meetingChunks,...shopCafeChunks,...spatialChunks,...homeTechChunks,...movementTravelChunks,...cooperationChunks,...relationsChunks,...studyDecisionChunks,...actionChangeChunks,...shoppingServiceChunks,...readingContrastChunks,...schoolRequestChunks,...schoolActionChunks,...schoolFriendChunks],
  examples: [...fullExamples, ...grammarExamples, ...vocabularyExamples,...readingExamples,...timeDayExamples,...familyExamples,...foodExamples,...bodyExamples,...homeExamples,...legacyExamples,...supplementaryWordExamples,...nounMorphologyExamples,...greetingExamples,...politenessExamples,...everydayRequestExamples,...smallTalkExamples,...meetingExamples,...shopCafeExamples,...colorCardExamples,...calendarOrderCardExamples,...spatialExamples,...foodExpansionExamples,...healthBodyExamples,...homeTechExamples,...movementTravelExamples,...cooperationExamples,...relationsExamples,...studyDecisionExamples,...actionChangeExamples,...shoppingServiceExamples,...readingContrastExamples,...schoolRequestExamples,...schoolActionExamples,...schoolFriendExamples,...presentFormExamples,...pastFormExamples,...lessonHintExamples,...recognisableExamples],
  studyItems: [...fullStudyItems, ...grammarStudyItems, ...vocabularyStudyItems,...readingStudyItems,...timeDayStudyItems,...familyStudyItems,...foodStudyItems,...bodyStudyItems,...homeStudyItems,...supplementaryWordStudyItems,...nounMorphologyStudyItems,...greetingStudyItems,...politenessStudyItems,...everydayRequestStudyItems,...smallTalkStudyItems,...meetingStudyItems,...shopCafeStudyItems,...colorCardStudyItems,...calendarOrderCardStudyItems,...spatialStudyItems,...foodExpansionStudyItems,...healthBodyStudyItems,...homeTechStudyItems,...movementTravelStudyItems,...cooperationStudyItems,...relationsStudyItems,...studyDecisionStudyItems,...actionChangeStudyItems,...shoppingServiceStudyItems,...readingContrastStudyItems,...schoolRequestStudyItems,...schoolActionStudyItems,...schoolFriendStudyItems,...presentFormStudyItems,...newLessonHintStudyItems,...recognisableStudyItems],
  contentBlocks: [...fullContentBlocks, ...grammarBlocks],
  exerciseDefinitions: [...exerciseDefinitions, ...grammarDefinitions],
  exerciseItems: [...fullExerciseItems, ...grammarItems],
  exerciseUses: [...fullExerciseUses, ...grammarUses],
  lessons: [...fullLessons, ...grammarLessons],
  flows: [...fullFlows, ...grammarFlows],
};
