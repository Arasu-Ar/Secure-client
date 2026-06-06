import { useState, useEffect } from 'react';
import api from '../../services/api';
import { HiOutlineCube, HiOutlineBriefcase, HiOutlineCalendar, HiOutlineChatAlt2 } from 'react-icons/hi';

export default function Dashboard() {
  const [stats, setStats] = useState({ products: 0, services: 0, appointments: 0, feedbacks: 0 });
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    Promise.allSettled([
      api.get('/products'),
      api.get('/services'),
      api.get('/appointments'),
      api.get('/feedbacks/all'),
    ]).then(([p, s, a, f]) => {
      setStats({
        products: p.status === 'fulfilled' ? p.value.data.length : 0,
        services: s.status === 'fulfilled' ? s.value.data.length : 0,
        appointments: a.status === 'fulfilled' ? a.value.data.length : 0,
        feedbacks: f.status === 'fulfilled' ? f.value.data.length : 0,
      });
      if (a.status === 'fulfilled') setAppointments(a.value.data.slice(0, 5));
    });
  }, []);

  const cards = [
    { label: 'Products', value: stats.products, icon: HiOutlineCube, color: 'bg-blue-50 text-blue-600' },
    { label: 'Services', value: stats.services, icon: HiOutlineBriefcase, color: 'bg-green-50 text-green-600' },
    { label: 'Appointments', value: stats.appointments, icon: HiOutlineCalendar, color: 'bg-amber-50 text-amber-600' },
    { label: 'Feedbacks', value: stats.feedbacks, icon: HiOutlineChatAlt2, color: 'bg-purple-50 text-purple-600' },
  ];

  const statusColors = { pending: 'bg-yellow-100 text-yellow-700', confirmed: 'bg-blue-100 text-blue-700', completed: 'bg-green-100 text-green-700', cancelled: 'bg-red-100 text-red-700' };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard Overview</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">{label}</span>
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${color}`}><Icon className="w-5 h-5" /></div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{value}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Recent Appointments</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="px-5 py-3 text-left">Name</th>
                <th className="px-5 py-3 text-left">Service</th>
                <th className="px-5 py-3 text-left">Date</th>
                <th className="px-5 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {appointments.length === 0 ? (
                <tr><td colSpan={4} className="px-5 py-8 text-center text-gray-400">No appointments yet</td></tr>
              ) : appointments.map(apt => (
                <tr key={apt._id} className="hover:bg-gray-50">
                  <td className="px-5 py-3 font-medium text-gray-900">{apt.name}</td>
                  <td className="px-5 py-3 text-gray-600">{apt.service}</td>
                  <td className="px-5 py-3 text-gray-600">{new Date(apt.date).toLocaleDateString()}</td>
                  <td className="px-5 py-3"><span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[apt.status] || ''}`}>{apt.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
