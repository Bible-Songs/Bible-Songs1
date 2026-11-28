import type {Painter} from './SermonAnimation';
import type {ScenePainter} from './love-kit';
import {scenesA} from './love-scenes-a';
import {scenesB} from './love-scenes-b';
import {scenesC} from './love-scenes-c';
import {scenesD} from './love-scenes-d';
import {scenesE} from './love-scenes-e';
import {scenesF} from './love-scenes-f';

const scenes: Readonly<Record<string, ScenePainter>> = Object.assign(
 Object.create(null) as Record<string, ScenePainter>, scenesA, scenesB, scenesC, scenesD, scenesE, scenesF,
);
export const loveArt: ReadonlySet<string> = new Set(Object.keys(scenes));

export const paintLove: Painter = (context, art, time, elapsed) => {
 const paint = scenes[art];
 if (!paint) throw new Error('Missing Immeasurable Love artwork: ' + art);
 context.save();
 try {
  paint(context, time, elapsed);
 } finally {
  context.restore();
 }
};
