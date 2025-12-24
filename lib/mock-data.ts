// Mock 数据

export interface Project {
  id: string
  title: string
  category: string
  principal: string
  department: string
  status: '申报中' | '在研' | '已结题' | '已验收'
  budget: number
  startDate: string
  endDate: string
  progress: number
  similarity?: number
}

export interface Expense {
  id: string
  projectId: string
  projectName: string
  category: string
  amount: number
  date: string
  description: string
  status: '待审批' | '已审批' | '已拒绝'
}

export interface Achievement {
  id: string
  type: '论文' | '专利' | '著作' | '奖项'
  title: string
  authors: string[]
  publishDate: string
  journal?: string
  impactFactor?: number
  patentNumber?: string
}

export interface Researcher {
  id: string
  name: string
  department: string
  title: string
  email: string
  projects: number
  achievements: number
  avatar?: string
}

export const mockProjects: Project[] = [
  {
    id: 'P001',
    title: '基于AI的疾病诊断辅助系统研究',
    category: '国家自然科学基金',
    principal: '张医生',
    department: '影像科',
    status: '在研',
    budget: 500000,
    startDate: '2024-01-15',
    endDate: '2026-12-31',
    progress: 45,
    similarity: 12
  },
  {
    id: 'P002',
    title: '新型抗癌药物临床试验研究',
    category: '省级重点项目',
    principal: '李教授',
    department: '肿瘤科',
    status: '在研',
    budget: 1200000,
    startDate: '2023-06-01',
    endDate: '2025-12-31',
    progress: 68,
    similarity: 8
  },
  {
    id: 'P003',
    title: '心血管疾病早期预警模型建立',
    category: '院内青年基金',
    principal: '王医生',
    department: '心内科',
    status: '申报中',
    budget: 150000,
    startDate: '2025-01-01',
    endDate: '2026-12-31',
    progress: 0,
    similarity: 25
  },
  {
    id: 'P004',
    title: '糖尿病患者营养干预策略研究',
    category: '横向课题',
    principal: '赵主任',
    department: '内分泌科',
    status: '已结题',
    budget: 300000,
    startDate: '2022-03-01',
    endDate: '2024-11-30',
    progress: 100,
  },
]

export const mockExpenses: Expense[] = [
  {
    id: 'E001',
    projectId: 'P001',
    projectName: '基于AI的疾病诊断辅助系统研究',
    category: '设备费',
    amount: 85000,
    date: '2024-11-15',
    description: '购买GPU服务器',
    status: '已审批'
  },
  {
    id: 'E002',
    projectId: 'P002',
    projectName: '新型抗癌药物临床试验研究',
    category: '材料费',
    amount: 120000,
    date: '2024-12-01',
    description: '采购试验药物',
    status: '待审批'
  },
  {
    id: 'E003',
    projectId: 'P001',
    projectName: '基于AI的疾病诊断辅助系统研究',
    category: '差旅费',
    amount: 15000,
    date: '2024-11-20',
    description: '参加国际学术会议',
    status: '已审批'
  },
  {
    id: 'E004',
    projectId: 'P001',
    projectName: '基于AI的疾病诊断辅助系统研究使用的DGX服务器',
    category: '设备费',
    amount: 15000,
    date: '2024-11-20',
    description: '采购用于AI计算的DGX服务器',
    status: '待审批'
  },
]

export const mockAchievements: Achievement[] = [
  {
    id: 'A001',
    type: '论文',
    title: 'Deep Learning for Medical Image Analysis: A Comprehensive Review',
    authors: ['张医生', '李教授', '王医生'],
    publishDate: '2024-08-15',
    journal: 'Nature Medicine',
    impactFactor: 58.7
  },
  {
    id: 'A002',
    type: '专利',
    title: '一种智能医疗诊断装置',
    authors: ['李教授', '张医生'],
    publishDate: '2024-06-20',
    patentNumber: 'CN202410123456.7'
  },
  {
    id: 'A003',
    type: '论文',
    title: 'Clinical Outcomes of Novel Cancer Treatment Protocol',
    authors: ['李教授', '赵主任'],
    publishDate: '2024-09-10',
    journal: 'The Lancet Oncology',
    impactFactor: 51.1
  },
]

export const mockResearchers: Researcher[] = [
  {
    id: 'R001',
    name: '张医生',
    department: '影像科',
    title: '副主任医师',
    email: 'zhang@hospital.com',
    projects: 3,
    achievements: 8
  },
  {
    id: 'R002',
    name: '李教授',
    department: '肿瘤科',
    title: '主任医师/教授',
    email: 'li@hospital.com',
    projects: 5,
    achievements: 15
  },
  {
    id: 'R003',
    name: '王医生',
    department: '心内科',
    title: '主治医师',
    email: 'wang@hospital.com',
    projects: 2,
    achievements: 4
  },
  {
    id: 'R004',
    name: '赵主任',
    department: '内分泌科',
    title: '主任医师',
    email: 'zhao@hospital.com',
    projects: 4,
    achievements: 12
  },
]

// 统计数据
export const mockStats = {
  totalProjects: 156,
  ongoingProjects: 89,
  completedProjects: 52,
  pendingProjects: 15,
  totalBudget: 25680000,
  usedBudget: 18450000,
  totalResearchers: 248,
  totalAchievements: 387,
  papers: 245,
  patents: 89,
  awards: 53
}
