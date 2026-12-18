import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function StatCard({
  title,
  value,
  subtitle,
  trend,
  icon,
  children,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: { label: string; value: number; positive: boolean };
  icon?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <Card className="bg-white border border-gray-200 rounded-xl shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-0 pb-2.5">
        <CardTitle className="text-sm font-medium text-gray-500">{title}</CardTitle>
        {icon && <div className="text-gray-400">{icon}</div>}
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-gray-900">{value}</span>
          <span className="text-sm font-medium text-gray-500">{subtitle}</span>
        </div>
        {trend && (
          <div className={`mt-2 text-xs font-medium flex items-center gap-1 ${trend.positive ? "text-green-600" : "text-red-600"}`}>
            {trend.positive ? "▲" : "▼"} {trend.value}% {trend.label}
          </div>
        )}
        {children}
      </CardContent>
    </Card>
  );
}
