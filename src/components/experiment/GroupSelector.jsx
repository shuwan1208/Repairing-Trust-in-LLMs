import React from 'react';
import { Button } from '@/components/ui/button';
import { Shield, Heart, Search } from 'lucide-react';

const groups = [
  {
    id: 'control',
    label: 'A. Control',
    desc: 'Direct correction',
    icon: Shield,
  },
  {
    id: 'apology',
    label: 'B. Apology',
    desc: 'Strong self-criticism',
    icon: Heart,
  },
  {
    id: 'explanation',
    label: 'C. Explanation',
    desc: 'Diagnostic card',
    icon: Search,
  },
];

export default function GroupSelector({ activeGroup, onSelectGroup }) {
  return (
    <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border bg-muted/30">
      <span className="text-xs font-medium text-muted-foreground mr-2">Repair Mode:</span>
      {groups.map((g) => {
        const Icon = g.icon;
        const isActive = activeGroup === g.id;
        return (
          <Button
            key={g.id}
            variant={isActive ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onSelectGroup(g.id)}
            className={`text-xs gap-1.5 h-7 rounded-full px-3 transition-all ${
              isActive ? '' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon className="w-3 h-3" />
            {g.label}
          </Button>
        );
      })}
    </div>
  );
}