"use client";
import {
  Bar,
  BarChart,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
} from "recharts";

export function Bercharts({ monthlyRevenue } : {monthlyRevenue : {_id:string ,amount:number}[]}) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart
          data={monthlyRevenue || []}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <Bar dataKey="amount" fill="#1A7A6D" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Linecharts({
  monthlyOrders,
}: {
  monthlyOrders: { _id: string; count: number }[];
}) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height={280}>
        <LineChart
          data={monthlyOrders || []}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <Line
            type="monotone"
            dataKey="count"
            stroke="#1A7A6D"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Piecharts({
  listingStatusDistribution,
}: {
  listingStatusDistribution: { count: number; status: string }[];
}) {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={listingStatusDistribution || []}
            dataKey="count"
            nameKey="status"
            cx="50%"
            cy="50%"
            outerRadius={80}
            fill="#8884d8"
            label
          >
            {(listingStatusDistribution || []).map(
              (entry: any, index: number) => (
                <Cell
                  key={`cell-${index}`}
                  fill={["#1A7A6D", "#0E5B4C", "#0D4C41", "#146B5F"][index % 4]}
                />
              ),
            )}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
