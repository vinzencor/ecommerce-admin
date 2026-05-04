import { Card } from '@/components/ui/card'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { type ExpenseStats } from '../api/expenses.api'

interface CategoryBreakdownProps {
  distribution: ExpenseStats['categoryDistribution']
}

export default function CategoryBreakdown({ distribution }: CategoryBreakdownProps) {
  return (
    <Card className="p-8 rounded-3xl border-slate-100 bg-white shadow-sm">
      <h3 className="text-lg font-black text-slate-900 tracking-tight mb-8">
        Categorical Distribution
      </h3>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={distribution}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={8}
              dataKey="value"
            >
              {distribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                border: '1px solid #f1f5f9',
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                padding: '12px',
              }}
              itemStyle={{ fontSize: '12px', fontWeight: '800' }}
            />
            <Legend
              verticalAlign="middle"
              align="right"
              layout="vertical"
              iconType="circle"
              formatter={(value) => (
                <span className="text-[12px] font-bold text-slate-600">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
