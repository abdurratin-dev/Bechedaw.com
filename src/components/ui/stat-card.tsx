import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export function StatCard({
  title,
  value,
  subtitle,
  trend,
  icon,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: { label: string; value: number; positive: boolean };
  icon?: React.ReactNode;
}) {
  return (
    <Card className="bg-card border border-border rounded-xl shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-0 pb-2.5">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        {icon && <div className="text-muted-foreground/70">{icon}</div>}
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-foreground">{value}</span>
          <span className="text-sm font-medium text-muted-foreground">{subtitle}</span>
        </div>
        {trend && (
          <div className={`mt-2 text-xs font-medium flex items-center gap-1 ${trend.positive ? "text-green-600" : "text-red-600"}`}>
            {trend.positive ? "▲" : "▼"} {trend.value}% {trend.label}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
