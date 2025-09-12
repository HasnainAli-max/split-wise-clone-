export default function Dashboard() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card title="Total Groups" value="5" />
        <Card title="Friends" value="12" />
        <Card title="Pending" value="$342" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <ChartCard title="Monthly Expenses (Line)">
          <SimpleLineChart data={[120, 240, 180, 360, 220, 400, 320, 280, 360, 300, 420, 380]} />
        </ChartCard>
        <ChartCard title="Category Breakdown (Bar)">
          <SimpleBarChart labels={["Food", "Rent", "Travel", "Bills", "Other"]} values={[180, 420, 120, 260, 140]} />
        </ChartCard>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <div className="text-sm text-gray-500 dark:text-gray-400">{title}</div>
      <div className="mt-2 text-2xl font-semibold text-gray-900 dark:text-gray-100">{value}</div>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <div className="mb-3 text-sm text-gray-500 dark:text-gray-400">{title}</div>
      {children}
    </div>
  );
}

function SimpleLineChart({ data = [] }) {
  const width = 500;
  const height = 180;
  const padding = 24;
  const maxVal = Math.max(...data, 1);
  const stepX = (width - padding * 2) / (data.length - 1 || 1);
  const points = data
    .map((v, i) => {
      const x = padding + i * stepX;
      const y = padding + (1 - v / maxVal) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44">
      <rect x="0" y="0" width={width} height={height} rx="12" className="fill-gray-50 dark:fill-gray-800" />
      <polyline points={points} className="fill-none stroke-indigo-500" strokeWidth="2" />
      {data.map((v, i) => {
        const x = padding + i * stepX;
        const y = padding + (1 - v / maxVal) * (height - padding * 2);
        return <circle key={i} cx={x} cy={y} r="3" className="fill-indigo-500" />;
      })}
    </svg>
  );
}

function SimpleBarChart({ labels = [], values = [] }) {
  const width = 500;
  const height = 180;
  const padding = 24;
  const maxVal = Math.max(...values, 1);
  const barGap = 8;
  const barWidth = (width - padding * 2 - barGap * (values.length - 1)) / (values.length || 1);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44">
      <rect x="0" y="0" width={width} height={height} rx="12" className="fill-gray-50 dark:fill-gray-800" />
      {values.map((v, i) => {
        const x = padding + i * (barWidth + barGap);
        const h = (v / maxVal) * (height - padding * 2);
        const y = height - padding - h;
        return (
          <g key={i}>
            <rect x={x} y={y} width={barWidth} height={h} className="fill-purple-500/80" />
          </g>
        );
      })}
    </svg>
  );
}


