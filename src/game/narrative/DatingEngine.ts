import { Story } from 'inkjs';

export interface NPCProfile {
  id: string;
  name: string;
  role: string;
  affinity: number;
  secretHint: string;
}

export const INITIAL_NPCS: NPCProfile[] = [
  { id: 'kael', name: 'Kael', role: 'Rooftop DJ', affinity: 10, secretHint: 'Meets at the Pier when it rains.' },
  { id: 'sora', name: 'Sora', role: 'Cafe Barista', affinity: 15, secretHint: 'Loves sunset Polaroids.' },
  { id: 'aria', name: 'Aria', role: 'Fashion Stylist', affinity: 20, secretHint: 'Rates plaza runway looks.' },
];

export class DatingEngine {
  private stories = new Map<string, Story>();

  public loadInkStory(npcId: string, inkJson: string) {
    this.stories.set(npcId, new Story(inkJson));
  }

  public stepDialogue(npcId: string, choiceIndex?: number) {
    const story = this.stories.get(npcId);
    if (!story) return { text: '', choices: [] as string[] };
    if (choiceIndex !== undefined && story.currentChoices[choiceIndex]) {
      story.ChooseChoiceIndex(choiceIndex);
    }
    let text = '';
    while (story.canContinue) text += story.Continue();
    const choices = story.currentChoices.map((c) => c.text);
    return { text: text.trim(), choices };
  }
}
