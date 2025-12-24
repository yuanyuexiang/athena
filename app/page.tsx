import { mockStats, mockProjects, mockExpenses } from '@/lib/mock-data'
import { 
  FolderKanban, 
  DollarSign, 
  Award, 
  Users,
  TrendingUp,
  Clock,
  AlertCircle
} from 'lucide-react'

export default function HomePage() {
  const stats = [
    { 
      label: '总项目数', 
      value: mockStats.totalProjects, 
      icon: FolderKanban,
      color: 'bg-blue-500'
    },
    { 
      label: '在研项目', 
      value: mockStats.ongoingProjects, 
      icon: Clock,
      color: 'bg-green-500'
    },
    { 
      label: '科研经费(万元)', 
      value: (mockStats.totalBudget / 10000).toFixed(0), 
      icon: DollarSign,
      color: 'bg-purple-500'
    },
    { 
      label: '科研成果', 
      value: mockStats.totalAchievements, 
      icon: Award,
      color: 'bg-orange-500'
    },
  ]

  const recentProjects = mockProjects.slice(0, 3)
  const pendingExpenses = mockExpenses.filter(e => e.status === '待审批')

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">工作台</h1>
        <p className="text-gray-500 mt-1">欢迎回来，快速了解科研概况</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 待办事项 */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">待办事项</h2>
            <span className="bg-red-100 text-red-600 text-sm font-medium px-3 py-1 rounded-full">
              {pendingExpenses.length} 项待处理
            </span>
          </div>
          <div className="space-y-3">
            {pendingExpenses.map((expense) => (
              <div key={expense.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                <AlertCircle className="w-5 h-5 text-orange-500 mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{expense.description}</p>
                  <p className="text-sm text-gray-500 mt-1">{expense.projectName}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                    <span>金额: ¥{expense.amount.toLocaleString()}</span>
                    <span>•</span>
                    <span>{expense.date}</span>
                  </div>
                </div>
                <button className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600">
                  审批
                </button>
              </div>
            ))}
            {pendingExpenses.length === 0 && (
              <p className="text-center text-gray-500 py-8">暂无待办事项</p>
            )}
          </div>
        </div>

        {/* 最近项目 */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">最近项目</h2>
            <a href="/projects" className="text-blue-600 text-sm hover:underline">查看全部</a>
          </div>
          <div className="space-y-3">
            {recentProjects.map((project) => (
              <div key={project.id} className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 cursor-pointer">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-gray-900 flex-1">{project.title}</h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    project.status === '在研' ? 'bg-green-100 text-green-700' :
                    project.status === '申报中' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>{project.principal}</span>
                  <span>•</span>
                  <span>{project.department}</span>
                </div>
                <div className="mt-3">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">进度</span>
                    <span className="text-gray-900 font-medium">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 快速操作 */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">快速操作</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <FolderKanban className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-700">新建项目</p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <DollarSign className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-700">经费申请</p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <Award className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-700">成果登记</p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <TrendingUp className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-700">数据分析</p>
          </button>
        </div>
      </div>
    </div>
  )
}
