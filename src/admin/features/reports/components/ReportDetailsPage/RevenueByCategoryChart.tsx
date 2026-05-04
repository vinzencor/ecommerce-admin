import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function RevenueByCategoryChart({ data }: { data?: any[] }) {
  const chartData = data?.map(item => ({
    name: item.name,
    revenue: item.value
  })) || []

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Revenue by Category</h3>
          <p className="text-sm text-gray-500">Top earning product categories</p>
        </div>
      </div>

      <div className="flex-1 w-full min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 0, right: 0, left: 30, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={true}
              vertical={false}
              stroke="#f3f4f6"
            />
            <XAxis
              type="number"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 600 }}
              tickFormatter={(value) => `₹${value / 1000}k`}
            />
            <YAxis
              type="category"
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#4b5563', fontSize: 12, fontWeight: 600 }}
              dy={4}
            />
            <Tooltip
              cursor={{ fill: '#f3f4f6' }}
              contentStyle={{
                backgroundColor: '#fff',
                borderRadius: '12px',
                border: '1px solid #f3f4f6',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                padding: '12px',
              }}
              itemStyle={{ fontSize: '12px', fontWeight: 'bold', color: '#111827' }}
              formatter={(value: unknown) => [`₹${Number(value || 0).toLocaleString()}`, 'Revenue']}
            />
            <Bar dataKey="revenue" fill="#8b5cf6" radius={[0, 4, 4, 0]} maxBarSize={30} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
