import {
  assertWallpaperDefinition,
  createDialogueLineResolver,
  defineWallpaper,
} from "ba-memorial-lobby-wallpaper-runtime";

export type VoiceLocale = "ja" | "zh-cn" | "ko";
export type SubtitleLocale = "zh-cn" | "ja" | "ko" | "en";

// ---------------------------------------------------------------------------
// Project identity.
//
// This file is the single source of truth for character-specific content.
// Replace every placeholder value with the actual character data before
// building a wallpaper from this template. See docs/CREATING-A-PROJECT.md.
// ---------------------------------------------------------------------------
export const PROJECT = {
  id: "blue-archive-toki",
  slug: "toki",
  title: "Toki",
  editionLabel: `PUBLIC EDITION · ${__WALLPAPER_VERSION__}`,
} as const;

export const VOICE_LOCALES: readonly VoiceLocale[] = ["zh-cn","ja","ko"];
export const SUBTITLE_LOCALES: readonly SubtitleLocale[] = ["zh-cn","ja","ko","en"];

export const BGM = {
  title: "Daily Routine 247",
  path: `./assets/${PROJECT.slug}/bgm/my-character-bgm.flac`,
} as const;

export interface DialogueLine {
  id: string;
  text: Record<SubtitleLocale, string>;
}

export interface DialogueDefinition {
  index: number;
  motionAnimation: string;
  attachmentAnimation: string;
  duration: number;
  lines: readonly DialogueLine[];
}

// Replace the placeholder model/animation/bone values below with values
// obtained from `npm run inspect:spine` after placing the real model in
// local-assets/original/model/.
export const MODEL = {
  binary: `./assets/${PROJECT.slug}/model/my-character.skel`,
  atlases: {
    "2k": `./assets/${PROJECT.slug}/model/my-character.atlas`,
    "4k": `./assets/${PROJECT.slug}/model-4k/my-character.atlas`,
    "8k": `./assets/${PROJECT.slug}/model-8k/my-character.atlas`,
  },
  spineVersion: "4.2.33",
  introAnimation: "Start_Idle_01",
  idleAnimation: "Idle_01",
  designViewport: {
    width: 2560,
    height: 1600,
    centerX: 0,
    centerY: 900,
  },
  tracks: {
    base: 0,
    motion: 1,
    attachment: 2,
  },
  interaction: {
    eyeBone: "Touch_Eye",
    headControlBone: "Touch_Point",
    headAnchorBone: "Touch_Point_Key",
    lookAnimation: "Look_01_M",
    lookEndMotionAnimation: "LookEnd_01_M",
    lookEndAttachmentAnimation: "LookEnd_01_A",
    patMotionAnimation: "Pat_01_M",
    patAttachmentAnimation: "Pat_01_A",
    patEndMotionAnimation: "PatEnd_01_M",
    patEndAttachmentAnimation: "PatEnd_01_A",
    headRadius: { x: 270, y: 230 },
    bodyFromHead: { x: -70, y: -610, radiusX: 620, radiusY: 900 },
    eyeClamp: { x: 112.5, y: 200 },
    patClamp: 34,
    dragThresholdPixels: 9,
    cooldownSeconds: 0.55,
    dialogueGraceSeconds: 0.75,
  },
} as const;

// Example dialogue placeholders. Replace the ids with the real event ids used
// by the voice files and fill in the localized subtitle text.
export const DIALOGUES: readonly DialogueDefinition[] = [
  {
    "index": 1,
    "motionAnimation": "Talk_01_M",
    "attachmentAnimation": "Talk_01_A",
    "duration": 16.666667938232422,
    "lines": [
      {
        "id": "ch0187_memoriallobby_1_1",
        "text": {
          "zh-cn": "这里乱七八糟的， 让您见笑了，老师。",
          "ja": "むさ苦しいところですが、\nどうぞ。先生。",
          "ko": "누추한 곳이지만,\n어서 오십시오. 선생님.",
          "en": "There's not much to see, but welcome, Sensei."
        }
      },
      {
        "id": "ch0187_memoriallobby_1_2",
        "text": {
          "zh-cn": "我正在像往常一样 检查保养装备。",
          "ja": "いつも通り、\n装備の点検をしておりました。",
          "ko": "언제나처럼, 장비 점검을\n하고 있었습니다.",
          "en": "I was checking my equipment, as usual."
        }
      },
      {
        "id": "ch0187_memoriallobby_1_3",
        "text": {
          "zh-cn": "实在非常抱歉， 让您担心了。",
          "ja": "ご心配をおかけし、\n申し訳ありません。",
          "ko": "걱정을 끼쳐 드려 죄송합니다.",
          "en": "I'm sorry to cause you concern."
        }
      }
    ]
  },
  {
    "index": 2,
    "motionAnimation": "Talk_02_M",
    "attachmentAnimation": "Talk_02_A",
    "duration": 12.666666984558105,
    "lines": [
      {
        "id": "ch0187_memoriallobby_2_1",
        "text": {
          "zh-cn": "是的，这是为了让它们 能一直保持最佳状态。",
          "ja": "はい、常に最善の状態を\n保つようにしています。",
          "ko": "네, 항상 최상의 상태를\n유지할 수 있도록 하고 있습니다.",
          "en": "Yes. I always try to maintain peak condition."
        }
      },
      {
        "id": "ch0187_memoriallobby_2_2",
        "text": {
          "zh-cn": "同样，这也是为了 让我成为一名不愧对C&C之名的女仆。",
          "ja": "C&Cの名に相応しい、\nそんな\nメイドになるためにも。",
          "ko": "C&C라는 이름에 걸맞는,\n그런 메이드가\n되기 위해서라도요.",
          "en": "To honor the name of C&C,\nI want to be a great maid."
        }
      }
    ]
  },
  {
    "index": 3,
    "motionAnimation": "Talk_03_M",
    "attachmentAnimation": "Talk_03_A",
    "duration": 16.666667938232422,
    "lines": [
      {
        "id": "ch0187_memoriallobby_3_1",
        "text": {
          "zh-cn": "是……吗？ 我不觉得这有什么特别的。",
          "ja": "そう……でしょうか。\n特別なことでは\nないと思いますが。",
          "ko": "그런…… 가요?\n특별한 일은 아니라고 생각합니다만.",
          "en": "Do you...really think so? It doesn't seem that special to me."
        }
      },
      {
        "id": "ch0187_memoriallobby_3_2",
        "text": {
          "zh-cn": "没想到老师竟然会这么说…… 我有点……",
          "ja": "先生がそう言って\nくださって……少し……",
          "ko": "선생님께서 그렇게\n말씀해주신다니…… 조금은……",
          "en": "But hearing you say that makes me think..."
        }
      }
    ]
  },
  {
    "index": 4,
    "motionAnimation": "Talk_04_M",
    "attachmentAnimation": "Talk_04_A",
    "duration": 17.400001525878906,
    "lines": [
      {
        "id": "ch0187_memoriallobby_4_1",
        "text": {
          "zh-cn": "我决定了。今天的保养 我要做得比平时更加完美。",
          "ja": "決めました。",
          "ko": "결정했습니다.",
          "en": "I'm determined."
        }
      },
      {
        "id": "ch0187_memoriallobby_4_2",
        "text": {
          "zh-cn": "目标是成为 【基沃托斯的最强女仆】， 【女仆中的女仆】。",
          "ja": "今日の整備は、\n普段より完璧に実行します。\n目標は\n「キヴォトス最強のメイド」、\n「メイドの中のメイド」です。",
          "ko": "오늘의 정비는,\n평소보다 완벽하게\n실행하겠습니다.\n목표는 <키보토스 최강의 메이드>,\n<메이드 중의 메이드>입니다.",
          "en": "Today's maintenance will be performed even more effectively than usual.\nThe goal is to become the best maid in Kivotos. The maid of all maids."
        }
      }
    ]
  },
  {
    "index": 5,
    "motionAnimation": "Talk_05_M",
    "attachmentAnimation": "Talk_05_A",
    "duration": 9,
    "lines": [
      {
        "id": "ch0187_memoriallobby_5",
        "text": {
          "zh-cn": "所以老师……能请您， 一直在我身边陪着我吗？",
          "ja": "それでは先生……\nおそばで、\n見守っていてくださいね？",
          "ko": "그러면 선생님……\n옆에서, 지켜봐 주세요?",
          "en": "Well, Sensei...\nPlease watch carefully, all right?"
        }
      }
    ]
  }
] as const;

export function voicePath(eventId: string, locale: VoiceLocale): string {
  return `./assets/${PROJECT.slug}/audio/${locale}/${eventId.toLowerCase()}.ogg`;
}

export const WALLPAPER_DEFINITION = defineWallpaper({
  schemaVersion: 1,
  id: PROJECT.id,
  model: {
    binary: MODEL.binary,
    atlases: MODEL.atlases,
    spineVersion: MODEL.spineVersion,
    designViewport: MODEL.designViewport,
  },
  animations: {
    intro: MODEL.introAnimation,
    idle: MODEL.idleAnimation,
    tracks: MODEL.tracks,
  },
  interactions: {
    eyeBone: MODEL.interaction.eyeBone,
    headControlBone: MODEL.interaction.headControlBone,
    headAnchorBone: MODEL.interaction.headAnchorBone,
    look: {
      animation: MODEL.interaction.lookAnimation,
      endMotionAnimation: MODEL.interaction.lookEndMotionAnimation,
      endAttachmentAnimation: MODEL.interaction.lookEndAttachmentAnimation,
    },
    pat: {
      motionAnimation: MODEL.interaction.patMotionAnimation,
      attachmentAnimation: MODEL.interaction.patAttachmentAnimation,
      endMotionAnimation: MODEL.interaction.patEndMotionAnimation,
      endAttachmentAnimation: MODEL.interaction.patEndAttachmentAnimation,
    },
    headRadius: MODEL.interaction.headRadius,
    bodyFromHead: MODEL.interaction.bodyFromHead,
    eyeClamp: MODEL.interaction.eyeClamp,
    patClamp: MODEL.interaction.patClamp,
    dragThresholdPixels: MODEL.interaction.dragThresholdPixels,
    cooldownSeconds: MODEL.interaction.cooldownSeconds,
    dialogueGraceSeconds: MODEL.interaction.dialogueGraceSeconds,
  },
  dialogues: DIALOGUES.map((dialogue) => ({
    index: dialogue.index,
    motionAnimation: dialogue.motionAnimation,
    attachmentAnimation: dialogue.attachmentAnimation,
    durationSeconds: dialogue.duration,
    lines: dialogue.lines,
  })),
  audio: {
    bgm: BGM,
    voicePath,
    voiceLocales: VOICE_LOCALES,
    subtitleLocales: SUBTITLE_LOCALES,
  },
});

assertWallpaperDefinition(WALLPAPER_DEFINITION);

export const findDialogueLine = createDialogueLineResolver(
  WALLPAPER_DEFINITION.dialogues,
);
