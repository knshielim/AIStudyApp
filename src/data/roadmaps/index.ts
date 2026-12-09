import type { Roadmap } from '@/lib/schema';
import { frontendReact } from './frontend-react';
import { backendNode } from './backend-node';
import { mobileFlutter } from './mobile-flutter';
import { androidKotlin } from './android-kotlin';
import { cloudFundamentals } from './cloud-fundamentals';
import { dataAiPython } from './data-ai-python';
import { dsaInterview } from './dsa-interview';
import { uiuxBasics } from './uiux-basics';

export const bundledRoadmaps: Roadmap[] = [
  frontendReact,
  backendNode,
  mobileFlutter,
  androidKotlin,
  cloudFundamentals,
  dataAiPython,
  dsaInterview,
  uiuxBasics,
];

export function getBundledRoadmap(id: string): Roadmap | undefined {
  return bundledRoadmaps.find((r) => r.id === id);
}
