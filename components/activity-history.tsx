import { Card } from '@/components/ui/card';

const activities = [
  {
    title: 'Summarized quarterly roadmap',
    time: '2 min ago'
  },
  {
    title: 'Scheduled design sync at 3:00 PM',
    time: '15 min ago'
  },
  {
    title: 'Generated follow-up email draft',
    time: '1 hour ago'
  }
];

export const ActivityHistory = () => (
  <Card className="glass-panel space-y-4 p-6">
    <div>
      <h3 className="text-lg font-semibold">Activity History</h3>
      <p className="text-xs text-white/50">Latest assistant operations.</p>
    </div>
    <div className="space-y-3">
      {activities.map((activity) => (
        <div
          key={activity.title}
          className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
        >
          <span>{activity.title}</span>
          <span className="text-xs text-white/40">{activity.time}</span>
        </div>
      ))}
    </div>
  </Card>
);
