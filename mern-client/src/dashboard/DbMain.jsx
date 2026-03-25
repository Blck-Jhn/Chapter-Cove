/* eslint-disable react/no-unescaped-entities */

import { HiChartPie, HiBookOpen, HiShoppingBag, HiUsers } from "react-icons/hi";

const Dashboard = () => {
  // Mock data for the UI 
  const stats = [
    { id: 1, name: 'Total Books', value: '824', icon: HiBookOpen, color: 'bg-blue-500' },
    { id: 2, name: 'Total Sales', value: '$12,450', icon: HiShoppingBag, color: 'bg-green-500' },
    { id: 3, name: 'Active Users', value: '1,205', icon: HiUsers, color: 'bg-purple-500' },
    { id: 4, name: 'Analytics', value: '+12.5%', icon: HiChartPie, color: 'bg-orange-500' },
  ];

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Admin Dashboard</h1>
        <p className="text-slate-500">Welcome back, Admin! Here is what's happening today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className={`${item.color} p-4 rounded-xl text-white`}>
              <item.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">{item.name}</p>
              <h3 className="text-2xl font-bold text-slate-800">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Quick Actions */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Store Overview</h2>
          <div className="h-64 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center">
             <p className="text-slate-400 font-medium">[ Sales Graph Placeholder ]</p>
          </div>
        </div>

        {/* Right: Recent Uploads */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Recent Uploads</h2>
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-16 bg-slate-200 rounded-md shrink-0"></div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Book Title {i}</p>
                  <p className="text-xs text-slate-500">Uploaded 2 hours ago</p>
                </div>
              </div>
            ))}
            <button className="w-full py-2 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
              View All Books
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Dashboard