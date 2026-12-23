import React from 'react';
import { BookOpen, Database, Map, Sparkles } from 'lucide-react';

export function CatalogActivityFeedTab({
  activeTab,
  ActivityBlock,
  activityData,
  navigate,
  handleOpenMap
}) {
  return (
    <>
        {activeTab === 'activity' && (
          <div className="space-y-2">
            <div className="pb-1 text-[11px] font-mono text-slate-400">
              Recent Cross-System Activity
            </div>

            {/* Story Recent Activity */}
            <ActivityBlock
              title="Stories & Scenarios"
              icon={<BookOpen size={14} />}
              color="var(--accent-primary)"
              items={activityData.storyItems}
              onItemClick={(item) =>
                navigate(item?.id ? `/foundry?view=scenarios&scenarioId=${encodeURIComponent(item.id)}` : '/foundry/story')
              }
            />

            {/* Elements Recent Activity */}
            <ActivityBlock
              title="Elements"
              icon={<Database size={14} />}
              color="var(--accent-green-dark)"
              items={activityData.elemItems}
              onItemClick={(item) =>
                navigate(item?.id ? `/foundry?view=elements&elementId=${encodeURIComponent(item.id)}` : '/foundry/elements')
              }
            />

            {/* Maps Recent Activity */}
            <ActivityBlock
              title="Maps"
              icon={<Map size={14} />}
              color="#34EBF7"
              items={activityData.mapItems}
              onItemClick={(item) => handleOpenMap(item.id)}
            />

            {/* AIME Recent Activity */}
            <ActivityBlock
              title="AIME Cards"
              icon={<Sparkles size={14} />}
              color="var(--accent-cyan-dark)"
              items={activityData.aimeItems}
              onItemClick={(item) => navigate('/foundry?view=scenarios&tab=brainstorm')}
            />
          </div>
        )}
    </>
  );
}

export default CatalogActivityFeedTab;
