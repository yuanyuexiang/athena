'use client'

import { mockAchievements } from '@/lib/mock-data'
import { Award, FileText, BookOpen, Trophy, Plus } from 'lucide-react'
import { useState } from 'react'

export default function AchievementsPage() {
  const [typeFilter, setTypeFilter] = useState('全部')

  const filteredAchievements = mockAchievements.filter(achievement => 
    typeFilter === '全部' || achievement.type === typeFilter
  )

  const getTypeIcon = (type: string) => {
    switch (type) {
      case '论文': return FileText
      case '专利': return Award
      case '著作': return BookOpen
      case '奖项': return Trophy
      default: return Award
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case '论文': return 'bg-blue-100 text-blue-700'
      case '专利': return 'bg-green-100 text-green-700'
      case '著作': return 'bg-purple-100 text-purple-700'
      case '奖项': return 'bg-orange-100 text-orange-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">成果管理</h1>
          <p className="text-gray-500 mt-1">科研成果登记、展示与价值挖掘</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <Plus className="w-5 h-5" />
          <span>登记成果</span>
        </button>
      </div>

      {/* 统计概览 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: '论文', count: 245, icon: FileText, color: 'bg-blue-500' },
          { label: '专利', count: 89, icon: Award, color: 'bg-green-500' },
          { label: '著作', count: 38, icon: BookOpen, color: 'bg-purple-500' },
          { label: '奖项', count: 53, icon: Trophy, color: 'bg-orange-500' },
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.count}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* 筛选栏 */}
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">类型筛选:</span>
          {['全部', '论文', '专利', '著作', '奖项'].map((type) => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                typeFilter === type
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* 成果列表 */}
      <div className="grid grid-cols-1 gap-4">
        {filteredAchievements.map((achievement) => {
          const Icon = getTypeIcon(achievement.type)
          return (
            <div key={achievement.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:border-blue-300 transition-colors cursor-pointer">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-lg ${getTypeColor(achievement.type).replace('text-', 'bg-').replace('100', '500')} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-3 py-1 text-xs rounded-full font-medium ${getTypeColor(achievement.type)}`}>
                      {achievement.type}
                    </span>
                    <span className="text-sm text-gray-500">{achievement.publishDate}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{achievement.title}</h3>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <p className="text-sm text-gray-600">
                      作者: {achievement.authors.join('、')}
                    </p>
                  </div>

                  {achievement.journal && (
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-gray-600">
                        期刊: <span className="font-medium text-gray-900">{achievement.journal}</span>
                      </span>
                      {achievement.impactFactor && (
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded font-medium">
                          IF: {achievement.impactFactor}
                        </span>
                      )}
                    </div>
                  )}

                  {achievement.patentNumber && (
                    <div className="text-sm text-gray-600">
                      专利号: <span className="font-medium text-gray-900">{achievement.patentNumber}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg text-sm whitespace-nowrap">
                    查看详情
                  </button>
                  <button className="px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg text-sm whitespace-nowrap">
                    导出证明
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filteredAchievements.length === 0 && (
        <div className="bg-white rounded-lg p-12 text-center">
          <p className="text-gray-500">没有找到匹配的成果记录</p>
        </div>
      )}
    </div>
  )
}
