export interface Memory {
  id: string;
  title: string;
  content: string;
  type: string;
  metadata?: Record<string, unknown>;
  created_at: number;
  updated_at: number;
}

export interface MemoryInput {
  title: string;
  content: string;
  type?: string;
  metadata?: Record<string, unknown>;
  project?: string;
  session_id?: string;
  topic_key?: string;
  scope?: 'project' | 'personal';
}

export interface MemoryType {
  id: string;
  name: string;
  schema?: unknown;
  created_at: number;
}

export interface SearchResult {
  id: string;
  title: string;
  content: string;
  type: string;
  score: number;
  created_at: number;
}

export interface HealthStatus {
  status: string;
  timestamp: string;
  basePath?: string;
  version?: string;
}

export type MemoryTypeKey = 'memory' | 'idea' | 'task' | 'note' | 'goal' | 'decision' | 'bugfix' | 'architecture' | 'config' | 'discovery' | 'preference';

export const TYPE_COLORS: Record<string, string> = {
  memory: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  idea: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  task: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  note: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
  goal: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  decision: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
  bugfix: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  architecture: 'bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-200',
  config: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
  discovery: 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200',
  preference: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
};

export const TYPE_ICONS: Record<string, string> = {
  memory: '📝',
  idea: '💡',
  task: '✅',
  note: '📋',
  goal: '🎯',
  decision: '⚖️',
  bugfix: '🐛',
  architecture: '🏗️',
  config: '⚙️',
  discovery: '🔍',
  preference: '❤️',
};
