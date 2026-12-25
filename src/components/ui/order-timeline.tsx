"use client";

interface OrderTimelineStep {
  status: string;
  label: string;
  completed: boolean;
  date?: string;
}

interface OrderTimelineProps {
  steps: OrderTimelineStep[];
}

export function OrderTimeline({ steps }: OrderTimelineProps) {
  return (
    <div className="relative space-y-6">
      {steps.map((step, index) => (
        <div key={step.status} className="relative flex items-start gap-4">
          {/* Timeline connector line */}
          {index < steps.length - 1 && (
            <div className="absolute top-8 bottom-8 left-3 w-0.5">
              {step.completed ? (
                <div className="h-full bg-[#117A66]" />
              ) : (
                <div className="h-full bg-muted" />
              )}
            </div>
          )}

          {/* Timeline marker */}
          <div className={`z-10 flex items-center justify-center ${
            step.completed
              ? "w-8 h-8 rounded-full bg-[#117A66] text-white shadow-sm"
              : "w-8 h-8 rounded-full border-2 border-border bg-card text-muted-foreground/70"
          }`}>
            {step.completed ? "✓" : String.fromCharCode(65 + index)}
          </div>

          {/* Step content */}
          <div className="flex-1">
            <p className={`text-sm font-medium ${
              step.completed ? "text-foreground" : "text-muted-foreground"
            }`}>{step.label}</p>
            {step.date && (
              <p className="text-xs text-muted-foreground/70 mt-0.5">
                {new Date(step.date).toLocaleString()}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}