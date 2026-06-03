import { Component, computed, signal } from '@angular/core';
import { TablerIconComponent } from '@tabler/icons-angular';

type KptTab = 'knowledge' | 'people' | 'tasks';

interface PerfKpi {
  title: string;
  value: string;
  delta?: string;
  deltaPositiveIsGood?: boolean;
  sub?: string;
}

interface TreemapTopic {
  id: string;
  name: string;
  pct: number;
  count: number;
  color: string;
  trending?: boolean;
}

@Component({
  selector: 'app-performance',
  imports: [TablerIconComponent],
  templateUrl: './performance.html',
  styleUrl: './performance.css',
})
export class Performance {
  readonly kpis: PerfKpi[] = [
    {
      title: 'AI Response Time',
      value: '5.2s',
      delta: '+18%',
      deltaPositiveIsGood: false,
      sub: 'avg. time to first token',
    },
    {
      title: 'No Answer Events',
      value: '5',
      sub: 'queries returning no result',
    },
  ];

  deltaClass(kpi: PerfKpi): string {
    if (!kpi.delta) return '';
    const isPositive = kpi.delta.startsWith('+');
    return (isPositive === kpi.deltaPositiveIsGood) ? 'delta-good' : 'delta-bad';
  }

  // ----- No Answer Prompt Categories treemap -----
  readonly kptTabDefs = [
    { id: 'knowledge' as KptTab, label: 'Knowledge' },
    { id: 'people' as KptTab, label: 'People' },
    { id: 'tasks' as KptTab, label: 'Tasks' },
  ];
  readonly activeTab = signal<KptTab>('knowledge');

  private readonly knowledgeNoAnswer: TreemapTopic[][] = [
    [
      { id: 'eg',  name: 'Macroeconomic Research',     pct: 28, count: 79, color: '#2c8aff' },
      { id: 'ml',  name: 'Labor & Social Policy',     pct: 17, count: 47, color: '#a855f7', trending: true },
      { id: 'oth', name: 'General Queries',            pct: 14, count: 40, color: '#5d6b7e' },
    ],
    [
      { id: 'cli', name: 'Climate, Energy & Infrastructure', pct: 11, count: 31, color: '#22d3ee' },
      { id: 'les', name: 'Project Lessons & Evidence',       pct:  9, count: 26, color: '#14b8a6' },
      { id: 'hf',  name: 'Housing & Urban Finance',          pct:  8, count: 22, color: '#ec4899' },
    ],
  ];

  private readonly peopleNoAnswer: TreemapTopic[][] = [
    [
      { id: 'sect', name: 'Sector Specialists',  pct: 31, count: 62, color: '#2c8aff' },
      { id: 'tech', name: 'Technical Experts',   pct: 23, count: 47, color: '#a855f7' },
      { id: 'lead', name: 'Project Leads',       pct: 16, count: 33, color: '#5d6b7e' },
    ],
    [
      { id: 'tta', name: 'Task Team Assistants', pct: 12, count: 24, color: '#22d3ee' },
      { id: 'eco', name: 'Economists',           pct: 10, count: 21, color: '#14b8a6' },
      { id: 'oth', name: 'Other Profiles',       pct:  8, count: 16, color: '#ec4899' },
    ],
  ];

  private readonly tasksNoAnswer: TreemapTopic[][] = [
    [
      { id: 'tor',  name: 'TOR Generation',         pct: 34, count: 41, color: '#2c8aff' },
      { id: 'sum',  name: 'Document Summaries',     pct: 22, count: 27, color: '#a855f7' },
      { id: 'less', name: 'Lessons Synthesis',      pct: 14, count: 17, color: '#5d6b7e' },
    ],
    [
      { id: 'rev', name: 'Peer Review Requests',    pct: 11, count: 14, color: '#22d3ee' },
      { id: 'pol', name: 'Policy Brief Drafts',     pct:  9, count: 11, color: '#14b8a6' },
      { id: 'oth', name: 'Other Tasks',             pct: 10, count: 12, color: '#ec4899' },
    ],
  ];

  readonly activeTreemap = computed<TreemapTopic[][]>(() => {
    switch (this.activeTab()) {
      case 'people': return this.peopleNoAnswer;
      case 'tasks':  return this.tasksNoAnswer;
      default:       return this.knowledgeNoAnswer;
    }
  });

  rowFlex(row: TreemapTopic[]): number {
    return row.reduce((s, t) => s + t.pct, 0);
  }
}
