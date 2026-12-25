export function EmptyState({
  title = "No data found",
  description = "There are no items to display.",
  icon = null,
}: {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {icon && (
        <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground/70 mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-medium text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground mt-2">{description}</p>
    </div>
  );
}
