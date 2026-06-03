import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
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
  /** Unique id within the tab — also used as the route's topic query param. */
  id: string;
  name: string;
  pct: number;
  count: number;
  color: string;
  /** Existing prompt-category topic id this no-answer bucket maps to. */
  topicId: string;
  trending?: boolean;
}

@Component({
  selector: 'app-performance',
  imports: [TablerIconComponent, RouterLink],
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
      value: '21',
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

  // Muted grey palette so no-answer cells read as "low-signal" rather than
  // competing visually with the Prompt Intent treemap. Darker = larger.
  // All shades dark enough for white text to remain legible.
  private readonly greys = ['#4B5563', '#6B7280', '#7B838E', '#8B939E', '#9CA3AF'];

  // Within each tab, count/pct tally exactly: pct = round(count / tabTotal × 100)
  // Grand total across all tabs = 21, matching the "No Answer Events" KPI above.
  // Knowledge tab total = 8
  private readonly knowledgeNoAnswer: TreemapTopic[][] = [
    [
      { id: 'restricted',     name: 'Restricted / Sensitive Topics', pct: 38, count: 3, color: this.greys[0], topicId: 'oth' },
      { id: 'niche-country',  name: 'Niche Country Data',            pct: 25, count: 2, color: this.greys[1], topicId: 'eg' },
      { id: 'pre-2000',       name: 'Pre-2000 Archive Queries',      pct: 13, count: 1, color: this.greys[2], topicId: 'les' },
      { id: 'cross-sector',   name: 'Cross-Sector Edge Cases',       pct: 12, count: 1, color: this.greys[3], topicId: 'cli' },
      { id: 'external-src',   name: 'Non-WB External Sources',       pct: 12, count: 1, color: this.greys[4], topicId: 'oth' },
    ],
  ];

  // People tab total = 7
  private readonly peopleNoAnswer: TreemapTopic[][] = [
    [
      { id: 'departed',  name: 'Departed Staff Profiles',  pct: 29, count: 2, color: this.greys[0], topicId: 'exp' },
      { id: 'external',  name: 'External Consultants',     pct: 29, count: 2, color: this.greys[1], topicId: 'peer' },
      { id: 'junior',    name: 'Junior / Intern Profiles', pct: 14, count: 1, color: this.greys[2], topicId: 'cel' },
      { id: 'visiting',  name: 'Visiting Faculty',         pct: 14, count: 1, color: this.greys[3], topicId: 'exp' },
      { id: 'non-wb',    name: 'Non-WB Affiliations',      pct: 14, count: 1, color: this.greys[4], topicId: 'peer' },
    ],
  ];

  // Tasks tab total = 6
  private readonly tasksNoAnswer: TreemapTopic[][] = [
    [
      { id: 'realtime',     name: 'Real-Time Data Generation', pct: 33, count: 2, color: this.greys[0], topicId: 'tor' },
      { id: 'media',        name: 'Image / Media Outputs',     pct: 17, count: 1, color: this.greys[1], topicId: 'doc' },
      { id: 'formula',      name: 'Custom Formula Synthesis',  pct: 17, count: 1, color: this.greys[2], topicId: 'syn' },
      { id: 'multilingual', name: 'Multilingual TOR Drafts',   pct: 17, count: 1, color: this.greys[3], topicId: 'tor' },
      { id: 'translation',  name: 'Live Translation Tasks',    pct: 16, count: 1, color: this.greys[4], topicId: 'syn' },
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
