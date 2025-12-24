'use client'

import { mockProjects } from '@/lib/mock-data'
import { Search, Filter, Plus, FileText, CheckCircle2, AlertTriangle } from 'lucide-react'
import { useState } from 'react'

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('全部')

  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.principal.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === '全部' || project.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">项目管理</h1>
          <p className="text-gray-500 mt-1">管理科研项目全生命周期</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <Plus className="w-5 h-5" />
          <span>新建项目</span>
        </button>
      </div>

      {/* 筛选栏 */}
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="搜索项目名称、负责人..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-2">
            {['全部', '申报中', '在研', '已结题', '已验收'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  statusFilter === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 项目列表 */}
      <div className="grid grid-cols-1 gap-4">
        {filteredProjects.map((project) => (
          <div key={project.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:border-blue-300 transition-colors cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold text-gray-900">{project.title}</h3>
                  <span className={`px-3 py-1 text-xs rounded-full font-medium ${
                    project.status === '在研' ? 'bg-green-100 text-green-700' :
                    project.status === '申报中' ? 'bg-blue-100 text-blue-700' :
                    project.status === '已结题' ? 'bg-purple-100 text-purple-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {project.status}
                  </span>
                  {project.similarity && project.similarity > 20 && (
                    <span className="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
                      <AlertTriangle className="w-3 h-3" />
                      查重 {project.similarity}%
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <span className="font-medium">项目编号:</span> {project.id}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <span className="font-medium">类别:</span> {project.category}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">负责人</p>
                <p className="text-sm font-medium text-gray-900 mt-1">{project.principal}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">所属科室</p>
                <p className="text-sm font-medium text-gray-900 mt-1">{project.department}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">项目经费</p>
                <p className="text-sm font-medium text-gray-900 mt-1">¥{project.budget.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">项目周期</p>
                <p className="text-sm font-medium text-gray-900 mt-1">{project.startDate} ~ {project.endDate}</p>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">项目进度</span>
                <span className="text-gray-900 font-medium">{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all ${
                    project.progress === 100 ? 'bg-green-600' :
                    project.progress >= 50 ? 'bg-blue-600' :
                    'bg-orange-500'
                  }`}
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-200">
              <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded">
                <FileText className="w-4 h-4" />
                查看详情
              </button>
              {project.status === '在研' && (
                <>
                  <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded">
                    更新进度
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 rounded">
                    经费管理
                  </button>
                </>
              )}
              {project.status === '申报中' && project.similarity && (
                <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-orange-600 hover:bg-orange-50 rounded">
                  <AlertTriangle className="w-4 h-4" />
                  查看查重报告
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="bg-white rounded-lg p-12 text-center">
          <p className="text-gray-500">没有找到匹配的项目</p>
        </div>
      )}
    </div>
  )
}
