/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Place {
  name: string;
  address: string;
  rating?: number;
  description: string;
  category: string;
  whyFits: string;
  hours?: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  places?: Place[];
}

export interface QuickIntent {
  id: string;
  label: string;
  icon: any; // Lucide icon type
  prompt: string;
}

export interface EnvironmentContext {
  weather: string;
  location: string | null;
}
