import { ReactNode } from 'react';

interface TimelineEvent {
  title: string;
  description: string;
  date: string;
  icon: ReactNode;
  status: 'completed' | 'pending' | 'failed';
  details?: string[];
}

interface TimelineProps {
  events: TimelineEvent[];
}

const statusColors = {
  completed: 'bg-green-500 text-white',
  pending: 'bg-gray-300 text-gray-700',
  failed: 'bg-red-500 text-white',
};

const statusBorderColors = {
  completed: 'bg-green-200',
  pending: 'bg-gray-200',
  failed: 'bg-red-200',
};

export default function Timeline({ events }: TimelineProps) {
  return (
    <div className="space-y-8">
      {events.map((event, index) => (
        <div key={index} className="flex gap-4">
          {/* Timeline marker */}
          <div className="flex flex-col items-center">
            <div
              className={`w-10 h-10 rounded-full ${statusColors[event.status]} flex items-center justify-center shadow-md`}
            >
              {event.icon}
            </div>
            {index < events.length - 1 && (
              <div className={`w-1 h-16 ${statusBorderColors[event.status]} my-2`}></div>
            )}
          </div>

          {/* Timeline content */}
          <div className="pb-8 flex-1">
            <div className="bg-white rounded-lg border border-amber-200 p-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-amber-900">{event.title}</h3>
                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {event.date}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{event.description}</p>
              {event.details && event.details.length > 0 && (
                <ul className="text-xs text-gray-500 space-y-1 list-disc list-inside">
                  {event.details.map((detail, i) => (
                    <li key={i}>{detail}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
