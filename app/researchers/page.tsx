'use client'

import { mockResearchers } from '@/lib/mock-data'
import { Users, Mail, Briefcase, Award, FolderKanban, Search } from 'lucide-react'
import { useState } from 'react'

export default function ResearchersPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredResearchers = mockResearchers.filter(researcher =>
    researcher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    researcher.department.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">人员管理</h1>
        <p className="text-gray-500 mt-1">科研人员信息、专家库与学协会任职管理</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">科研人员总数</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">248</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">主任医师</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">58</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">博士学位</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">89</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-purple-500 flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">学协会任职</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">126</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-orange-500 flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* 搜索栏 */}
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="搜索人员姓名、科室..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* 人员列表 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResearchers.map((researcher) => (
          <div key={researcher.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:border-blue-300 transition-colors cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                {researcher.name[0]}
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{researcher.name}</h3>
                <p className="text-sm text-gray-600 mb-2">{researcher.title}</p>
                <p className="text-sm text-blue-600 mb-3">{researcher.department}</p>
                
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <Mail className="w-4 h-4" />
                  <span className="truncate">{researcher.email}</span>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-4">
                  <div className="bg-blue-50 rounded px-3 py-2">
                    <div className="flex items-center gap-1 text-blue-600">
                      <FolderKanban className="w-4 h-4" />
                      <span className="text-xs">项目</span>
                    </div>
                    <p className="text-lg font-bold text-blue-900 mt-1">{researcher.projects}</p>
                  </div>
                  <div className="bg-green-50 rounded px-3 py-2">
                    <div className="flex items-center gap-1 text-green-600">
                      <Award className="w-4 h-4" />
                      <span className="text-xs">成果</span>
                    </div>
                    <p className="text-lg font-bold text-green-900 mt-1">{researcher.achievements}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
              <button className="flex-1 px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded">
                查看详情
              </button>
              <button className="flex-1 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded">
                科研履历
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredResearchers.length === 0 && (
        <div className="bg-white rounded-lg p-12 text-center">
          <p className="text-gray-500">没有找到匹配的人员</p>
        </div>
      )}
    </div>
  )
}
