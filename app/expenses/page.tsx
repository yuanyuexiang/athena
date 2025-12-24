'use client'

import { mockExpenses } from '@/lib/mock-data'
import { DollarSign, Filter, TrendingUp, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react'
import { useState } from 'react'

export default function ExpensesPage() {
  const [statusFilter, setStatusFilter] = useState('全部')

  const filteredExpenses = mockExpenses.filter(expense => 
    statusFilter === '全部' || expense.status === statusFilter
  )

  const totalAmount = mockExpenses.reduce((sum, e) => sum + e.amount, 0)
  const approvedAmount = mockExpenses
    .filter(e => e.status === '已审批')
    .reduce((sum, e) => sum + e.amount, 0)
  const pendingAmount = mockExpenses
    .filter(e => e.status === '待审批')
    .reduce((sum, e) => sum + e.amount, 0)

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">经费管理</h1>
        <p className="text-gray-500 mt-1">科研经费申请、审批、报销全流程管理</p>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">总申请金额</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">¥{totalAmount.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-blue-500 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">已审批金额</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">¥{approvedAmount.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-green-500 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">待审批金额</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">¥{pendingAmount.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-orange-500 flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* 筛选栏 */}
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-400" />
          <span className="text-sm font-medium text-gray-700">状态筛选:</span>
          {['全部', '待审批', '已审批', '已拒绝'].map((status) => (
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

      {/* 经费列表 */}
      <div className="space-y-4">
        {filteredExpenses.map((expense) => (
          <div key={expense.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 hover:border-blue-300 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold text-gray-900">{expense.description}</h3>
                  <span className={`px-3 py-1 text-xs rounded-full font-medium ${
                    expense.status === '已审批' ? 'bg-green-100 text-green-700' :
                    expense.status === '待审批' ? 'bg-orange-100 text-orange-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {expense.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{expense.projectName}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">¥{expense.amount.toLocaleString()}</p>
                <p className="text-sm text-gray-500 mt-1">{expense.category}</p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                申请日期: {expense.date}
              </span>
              <span>申请单号: {expense.id}</span>
            </div>

            <div className="flex items-center gap-2 pt-4 border-t border-gray-200">
              {expense.status === '待审批' && (
                <>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm">
                    通过审批
                  </button>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm">
                    拒绝申请
                  </button>
                </>
              )}
              <button className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg text-sm">
                查看详情
              </button>
              <button className="px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg text-sm">
                查看项目
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredExpenses.length === 0 && (
        <div className="bg-white rounded-lg p-12 text-center">
          <p className="text-gray-500">没有找到匹配的经费记录</p>
        </div>
      )}
    </div>
  )
}
