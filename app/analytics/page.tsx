'use client'

import { mockStats, mockProjects, mockAchievements } from '@/lib/mock-data'
import { BarChart3, TrendingUp, PieChart, Activity } from 'lucide-react'

export default function AnalyticsPage() {
  // 按科室统计项目数
  const departmentStats = mockProjects.reduce((acc, project) => {
    acc[project.department] = (acc[project.department] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // 按类别统计项目
  const categoryStats = mockProjects.reduce((acc, project) => {
    acc[project.category] = (acc[project.category] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  // 按年份统计成果
  const achievementYearStats = mockAchievements.reduce((acc, achievement) => {
    const year = achievement.publishDate.split('-')[0]
    acc[year] = (acc[year] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">统计分析</h1>
        <p className="text-gray-500 mt-1">多维度科研数据统计与可视化分析</p>
      </div>

      {/* 关键指标 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { 
            label: '项目完成率', 
            value: `${((mockStats.completedProjects / mockStats.totalProjects) * 100).toFixed(1)}%`,
            trend: '+12%',
            icon: TrendingUp,
            color: 'bg-green-500'
          },
          { 
            label: '经费使用率', 
            value: `${((mockStats.usedBudget / mockStats.totalBudget) * 100).toFixed(1)}%`,
            trend: '+8%',
            icon: Activity,
            color: 'bg-blue-500'
          },
          { 
            label: '人均成果数', 
            value: (mockStats.totalAchievements / mockStats.totalResearchers).toFixed(1),
            trend: '+15%',
            icon: BarChart3,
            color: 'bg-purple-500'
          },
          { 
            label: '高影响因子论文', 
            value: mockAchievements.filter(a => a.impactFactor && a.impactFactor > 10).length,
            trend: '+25%',
            icon: PieChart,
            color: 'bg-orange-500'
          },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-green-600 text-sm font-medium">{stat.trend}</span>
              </div>
              <p className="text-sm text-gray-600">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 科室项目分布 */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-6">各科室项目分布</h2>
          <div className="space-y-4">
            {Object.entries(departmentStats).map(([dept, count]) => {
              const percentage = (count / mockProjects.length) * 100
              return (
                <div key={dept}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{dept}</span>
                    <span className="text-sm text-gray-600">{count} 个项目 ({percentage.toFixed(0)}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-blue-600 h-3 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* 项目类别分布 */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-6">项目类别分布</h2>
          <div className="space-y-4">
            {Object.entries(categoryStats).map(([category, count], index) => {
              const percentage = (count / mockProjects.length) * 100
              const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500']
              return (
                <div key={category}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{category}</span>
                    <span className="text-sm text-gray-600">{count} 个 ({percentage.toFixed(0)}%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`${colors[index % colors.length]} h-3 rounded-full transition-all`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* 项目状态概览 */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6">项目状态概览</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: '申报中', count: mockStats.pendingProjects, color: 'bg-blue-100 text-blue-700' },
            { label: '在研', count: mockStats.ongoingProjects, color: 'bg-green-100 text-green-700' },
            { label: '已结题', count: mockStats.completedProjects, color: 'bg-purple-100 text-purple-700' },
            { label: '已验收', count: 15, color: 'bg-gray-100 text-gray-700' },
          ].map((status) => (
            <div key={status.label} className={`rounded-lg p-6 ${status.color}`}>
              <p className="text-sm font-medium mb-2">{status.label}</p>
              <p className="text-4xl font-bold">{status.count}</p>
              <p className="text-sm mt-2">
                占比 {((status.count / mockStats.totalProjects) * 100).toFixed(1)}%
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 年度成果趋势 */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6">年度成果发表趋势</h2>
        <div className="space-y-4">
          {Object.entries(achievementYearStats).sort().reverse().map(([year, count]) => {
            const maxCount = Math.max(...Object.values(achievementYearStats))
            const percentage = (count / maxCount) * 100
            return (
              <div key={year}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{year} 年</span>
                  <span className="text-sm text-gray-600">{count} 项成果</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded-full transition-all"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 导出报表 */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">报表导出</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-sm font-medium">
            项目统计报表
          </button>
          <button className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-sm font-medium">
            经费使用报表
          </button>
          <button className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-sm font-medium">
            成果统计报表
          </button>
          <button className="px-4 py-3 border-2 border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-sm font-medium">
            人员绩效报表
          </button>
        </div>
      </div>
    </div>
  )
}
