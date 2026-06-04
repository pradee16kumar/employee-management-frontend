import {
  useMemo,
  useState,
} from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function Analytics({
  analytics,
}) {
  const [selectedMonth, setSelectedMonth] =
    useState("");

  const COLORS = [
    "#2563eb",
    "#059669",
    "#d97706",
    "#dc2626",
  ];

  const departmentStats =
    analytics.departmentStats || [];

  const statusDistribution =
    analytics.statusDistribution || [];

  const monthlyJoinedEmployees = useMemo(
    () => {
      const monthlyData =
        analytics.formattedMonthlyData ||
        analytics.monthlyJoinedEmployees ||
        [];

      return MONTHS.map((month) => {
        const monthData = monthlyData.find(
          (item) => item.month === month
        );

        return {
          month,
          count: monthData?.count || 0,
        };
      });
    },
    [analytics]
  );

  const filteredMonthlyData =
    selectedMonth
      ? monthlyJoinedEmployees.filter(
          (item) =>
            item.month === selectedMonth
        )
      : monthlyJoinedEmployees;

  return (
    <div className="space-y-6 text-left">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-medium text-slate-500">
            Total Employees
          </h3>

          <h2 className="mb-0 mt-2 text-3xl font-semibold text-slate-950">
            {
              analytics.totalEmployees || 0
            }
          </h2>
        </div>

        <div className="rounded border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-medium text-slate-500">
            Active Employees
          </h3>

          <h2 className="mb-0 mt-2 text-3xl font-semibold text-emerald-600">
            {
              analytics.activeEmployees || 0
            }
          </h2>
        </div>

        <div className="rounded border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-medium text-slate-500">
            Inactive Employees
          </h3>

          <h2 className="mb-0 mt-2 text-3xl font-semibold text-red-600">
            {
              analytics.inactiveEmployees || 0
            }
          </h2>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded border border-slate-200 bg-white p-5">
          <h2 className="mb-4 text-base font-semibold text-slate-950">
            Department Wise Count
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart
              data={
                departmentStats
              }
            >
              <XAxis
                dataKey="department"
                tick={{
                  fill: "#64748b",
                  fontSize: 12,
                }}
              />

              <YAxis
                allowDecimals={false}
                tick={{
                  fill: "#64748b",
                  fontSize: 12,
                }}
              />

              <Tooltip />

              <Bar
                dataKey="count"
                fill="#2563eb"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded border border-slate-200 bg-white p-5">
          <h2 className="mb-4 text-base font-semibold text-slate-950">
            Employee Status
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>
              <Pie
                data={
                  statusDistribution
                }
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {statusDistribution.map(
                  (
                    entry,
                    index
                  ) => (
                    <Cell
                      key={index}
                      fill={
                        COLORS[
                          index %
                            COLORS.length
                        ]
                      }
                    />
                  )
                )}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded border border-slate-200 bg-white p-5">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="mb-0 text-base font-semibold text-slate-950">
              Monthly Joined Employees
            </h2>

            <p className="text-sm text-slate-500">
              {selectedMonth
                ? `Showing ${selectedMonth}`
                : "Showing all months"}
            </p>
          </div>

          {selectedMonth && (
            <button
              type="button"
              onClick={() =>
                setSelectedMonth("")
              }
              className="self-start rounded border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 sm:self-auto"
            >
              Show All
            </button>
          )}
        </div>

        <ResponsiveContainer
          width="100%"
          height={300}
        >
          <BarChart
            data={
              filteredMonthlyData
            }
          >
            <XAxis
              dataKey="month"
              tick={{
                fill: "#64748b",
                fontSize: 12,
              }}
            />

            <YAxis
              allowDecimals={false}
              tick={{
                fill: "#64748b",
                fontSize: 12,
              }}
            />

            <Tooltip />

            <Bar
              dataKey="count"
              fill="#0f766e"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>

        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-12">
          {monthlyJoinedEmployees.map(
            (item) => (
              <button
                type="button"
                key={item.month}
                onClick={() =>
                  setSelectedMonth(
                    selectedMonth === item.month
                      ? ""
                      : item.month
                  )
                }
                className={`rounded border px-2 py-2 text-center text-sm font-medium ${
                  selectedMonth === item.month
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span className="block">
                  {item.month}
                </span>

                <span
                  className={`block text-xs ${
                    selectedMonth === item.month
                      ? "text-blue-100"
                      : "text-slate-500"
                  }`}
                >
                  
                </span>
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
