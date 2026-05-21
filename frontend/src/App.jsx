import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  LayoutDashboard, 
  CarFront, 
  CalendarDays, 
  Users, 
  BarChart3, 
  LifeBuoy, 
  LogOut,
  Bell,
  Mail,
  Settings,
  Plus
} from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('fleet');
  
  return (
    <div className="flex h-screen bg-[#0f1115] text-white font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-[260px] bg-[#151921] border-r border-[#1f2937] flex flex-col justify-between z-10 relative shadow-2xl">
        
        {/* Logo Area */}
        <div className="p-6 pb-8">
          <div className="flex flex-col">
            <h1 className="text-2xl font-black tracking-wider text-[#a5f3fc]">
              NEON <span className="text-[#e2e8f0]">FLEET</span>
            </h1>
            <span className="text-[10px] text-gray-400 font-bold tracking-widest mt-1 uppercase">Fleet Commander</span>
          </div>
        </div>
        
        {/* Navigation Links */}
        <nav className="flex-1 px-4 space-y-2 overflow-y-auto mt-4">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === 'dashboard' 
                ? 'bg-[#1e293b] text-white border-l-2 border-[#a5f3fc] font-semibold bg-gradient-to-r from-[#1e293b] to-[#151921] shadow-md' 
                : 'text-gray-400 hover:bg-[#1e293b]/50 hover:text-white font-medium'
            }`}
          >
            <LayoutDashboard size={20} className={activeTab === 'dashboard' ? 'text-[#a5f3fc]' : ''} />
            <span>Dashboard</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('fleet')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === 'fleet' 
                ? 'bg-[#1e293b] text-white border-l-2 border-[#a5f3fc] font-semibold bg-gradient-to-r from-[#1e293b] to-[#151921] shadow-md' 
                : 'text-gray-400 hover:bg-[#1e293b]/50 hover:text-white font-medium'
            }`}
          >
            <CarFront size={20} className={activeTab === 'fleet' ? 'text-[#a5f3fc]' : ''} />
            <span>Fleet</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('bookings')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === 'bookings' 
                ? 'bg-[#1e293b] text-white border-l-2 border-[#a5f3fc] font-semibold bg-gradient-to-r from-[#1e293b] to-[#151921] shadow-md' 
                : 'text-gray-400 hover:bg-[#1e293b]/50 hover:text-white font-medium'
            }`}
          >
            <CalendarDays size={20} className={activeTab === 'bookings' ? 'text-[#a5f3fc]' : ''} />
            <span>Bookings</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('customers')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
              activeTab === 'customers' 
                ? 'bg-[#1e293b] text-white border-l-2 border-[#a5f3fc] font-semibold bg-gradient-to-r from-[#1e293b] to-[#151921] shadow-md' 
                : 'text-gray-400 hover:bg-[#1e293b]/50 hover:text-white font-medium'
            }`}
          >
            <Users size={20} className={activeTab === 'customers' ? 'text-[#a5f3fc]' : ''} />
            <span>Customers</span>
          </button>

          <button 
            onClick={() => setActiveTab('analytics')}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all mt-6 ${
               activeTab === 'analytics' 
                 ? 'bg-[#1e293b] text-white border-l-2 border-[#a5f3fc] font-semibold bg-gradient-to-r from-[#1e293b] to-[#151921] shadow-md' 
                 : 'text-gray-400 hover:bg-[#1e293b]/50 hover:text-white font-medium'
             }`}
           >
            <BarChart3 size={20} className={activeTab === 'analytics' ? 'text-[#a5f3fc]' : ''} />
            <span>Analytics</span>
          </button>
        </nav>
        
        {/* Bottom Actions */}
        <div className="p-6 pt-4 border-t border-[#1f2937] flex flex-col space-y-4">
           {activeTab === 'fleet' && (
              <button className="w-full py-3 mb-4 bg-[#a5f3fc] hover:bg-cyan-200 text-[#0f172a] font-bold rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.2)] transition text-sm flex items-center justify-center">
                 <Plus size={16} className="mr-2" /> Add New Vehicle
              </button>
           )}
          <button className="flex items-center space-x-3 text-gray-400 hover:text-white font-medium transition-colors text-sm">
            <LifeBuoy size={18} />
            <span>Support</span>
          </button>
          <button className="flex items-center space-x-3 text-gray-400 hover:text-white font-medium transition-colors text-sm">
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col bg-[#0a0c10] overflow-hidden relative">
        
        {/* Top Navbar */}
        <header className="h-[76px] border-b border-[#1f2937] flex justify-between items-center px-8 bg-[#151921]">
           <div className="flex-1 max-w-xl">
             <div className="relative">
                <input 
                  type="text" 
                  placeholder={activeTab === 'fleet' ? "Search vehicle, VIN or plate..." : "Search..."} 
                  className="w-full bg-[#1c222b] border border-[#2d3748] text-gray-300 text-sm px-10 py-2.5 rounded-lg focus:outline-none focus:border-[#a5f3fc] placeholder-gray-500 transition-colors"
                />
                <div className="absolute left-3.5 top-3 text-gray-500">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </div>
             </div>
           </div>

           <div className="flex items-center space-x-6 ml-4">
             <button className="text-gray-400 hover:text-[#a5f3fc] transition relative">
                <Bell size={18} />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border border-[#151921]"></span>
             </button>
             <button className="text-gray-400 hover:text-[#a5f3fc] transition">
                <Mail size={18} />
             </button>
             <button className="text-gray-400 hover:text-[#a5f3fc] transition">
                <Settings size={18} />
             </button>
             <div className="h-9 border-l border-[#2d3748] mx-2"></div>
             <div className="flex items-center space-x-3 cursor-pointer">
               <div className="hidden md:block text-right">
                  <p className="text-sm font-bold text-gray-200">Alex Mercer</p>
                  <p className="text-[10px] text-gray-500 font-medium">Admin Access</p>
               </div>
               <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 p-0.5 shadow-lg">
                  <div className="w-full h-full bg-[#151921] rounded-full flex items-center justify-center border-2 border-[#151921]">
                     <span className="text-white text-xs font-bold">AM</span>
                  </div>
               </div>
             </div>
           </div>
        </header>

        {/* Dynamic Content Body based on Active Tab */}
        <div className="flex-1 overflow-y-auto p-8 bg-[#0a0c10]">
           {activeTab === 'fleet' && <FleetInventoryView />}
           {activeTab === 'dashboard' && <DashboardView />}
           {activeTab === 'bookings' && <BookingsView />}
           {['customers', 'analytics'].includes(activeTab) && (
             <div className="flex h-full items-center justify-center text-gray-500 flex-col">
               <h2 className="text-2xl font-bold mb-2">Coming Soon</h2>
               <p>This module is currently under development.</p>
             </div>
           )}
        </div>
      </main>
    </div>
  );
}

// ---------------------------------------------------------
// Sub-Views
// ---------------------------------------------------------

function FleetInventoryView() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/cars');
      setCars(response.data);
    } catch (err) {
      console.error("Error fetching cars:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  return (
    <div className="fade-in max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-semibold text-gray-100 tracking-tight mb-2">Fleet Inventory</h2>
          <p className="text-gray-400 text-sm">Manage and monitor your premium vehicles</p>
        </div>
        <div className="flex items-center space-x-4">
           <div className="bg-[#151921] border border-[#2d3748] rounded-lg p-1 flex">
              <button className="px-5 py-1.5 bg-[#a5f3fc] text-[#0f172a] rounded-md text-xs font-bold shadow-sm">All</button>
              <button className="px-4 py-1.5 text-gray-400 hover:text-white rounded-md text-xs font-semibold transition">Luxury</button>
              <button className="px-4 py-1.5 text-gray-400 hover:text-white rounded-md text-xs font-semibold transition">SUV</button>
              <button className="px-4 py-1.5 text-gray-400 hover:text-white rounded-md text-xs font-semibold transition">Sport</button>
           </div>
           
           <div className="bg-[#151921] border border-[#2d3748] rounded-lg px-4 py-2 flex items-center cursor-pointer text-sm hover:border-gray-500 transition">
              <span className="text-gray-400 font-medium">Status: All</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 text-gray-500"><polyline points="6 9 12 15 18 9"></polyline></svg>
           </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20 text-gray-500">
           Loading fleet data...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
          {cars.map((car) => (
            <div key={car._id} className="bg-[#151921] border border-[#1f2937] rounded-xl overflow-hidden hover:border-[#374151] transition duration-300 flex flex-col group relative shadow-lg">
              
              {/* Image Section Mock */}
              <div className="h-56 bg-gradient-to-br from-[#1e293b] to-[#0f172a] relative border-b border-[#1f2937] flex flex-col justify-between items-start">
                 {/* Fake car image placeholder */}
                 <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" width="120" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a2 2 0 0 0-1.6-.8H8.3a2 2 0 0 0-1.6.8L4 11l-5.16.86a1 1 0 0 0-.84.99V16h3m10 0a2 2 0 1 0 4 0 2 2 0 0 0-4 0zM5 16a2 2 0 1 0 4 0 2 2 0 0 0-4 0z"></path><circle cx="7" cy="16" r="2"></circle><circle cx="17" cy="16" r="2"></circle></svg>
                 </div>

                 {/* Top tags */}
                 <div className="w-full flex justify-end p-4 relative z-10">
                    <div className="bg-black/60 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-full text-xs font-bold text-gray-200 shadow-md">
                       ${car.pricePerDay}/day
                    </div>
                 </div>
                 
                 {/* Bottom Status tags overlay */}
                 <div className="w-full p-4 relative z-10">
                   <span className={`text-[10px] tracking-wider px-3 py-1.5 rounded-full font-bold shadow-md border inline-flex items-center uppercase ${
                      car.available 
                      ? 'bg-green-500/10 text-green-400 border-green-500/20' 
                      : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                   }`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-2 ${car.available ? 'bg-green-400' : 'bg-blue-400'}`}></span>
                      {car.available ? 'AVAILABLE' : 'RENTED'}
                   </span>
                 </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-[#f1f5f9] leading-tight mb-1 group-hover:text-[#a5f3fc] transition">{car.make} {car.model}</h3>
                    <p className="text-[10px] text-gray-400 font-mono tracking-wider font-bold">YEAR: <span className="text-gray-300">{car.year}</span></p>
                  </div>
                  <button className="text-gray-500 hover:text-white transition p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>
                  </button>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="bg-[#1c222b] rounded-lg p-3 text-center border border-[#2d3748]/50">
                       <span className="block text-[10px] text-gray-500 font-bold mb-1 uppercase">CATEGORY</span>
                       <span className="block text-sm font-semibold text-gray-300">{car.type || 'Standard'}</span>
                    </div>
                    <div className="bg-[#1c222b] rounded-lg p-3 text-center border border-[#2d3748]/50">
                       <span className="block text-[10px] text-gray-500 font-bold mb-1 uppercase">{car.available ? 'FUEL' : 'NEXT AVAIL'}</span>
                       <span className="block text-sm font-semibold text-gray-300">{car.available ? 'Premium' : 'Soon'}</span>
                    </div>
                </div>

                <div className="mt-auto grid grid-cols-2 gap-3">
                  {car.available ? (
                      <button className="py-2.5 px-4 rounded-lg text-sm font-bold transition text-center bg-[#a5f3fc] text-[#0f172a] hover:bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.15)]">
                        Book Now
                      </button>
                   ) : (
                      <button className="py-2.5 px-4 rounded-lg text-sm font-bold transition text-center bg-[#1e293b] text-gray-500 cursor-not-allowed">
                        Unavailable
                      </button>
                   )}
                  <button className="py-2.5 px-4 rounded-lg text-sm font-bold transition border border-[#374151] hover:border-gray-400 hover:text-white text-gray-300 text-center">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Bottom Summary Bar */}
      <div className="mt-8 bg-[#151921] border border-[#2d3748] rounded-xl p-5 flex items-center justify-between shadow-lg">
         <div className="flex space-x-12 px-2">
            <div>
               <p className="text-[10px] text-gray-500 font-bold tracking-widest mb-1.5 uppercase">Total Value</p>
               <p className="text-2xl font-bold text-white">$12,450,200</p>
            </div>
            <div>
               <p className="text-[10px] text-gray-500 font-bold tracking-widest mb-1.5 uppercase">Utilization</p>
               <p className="text-2xl font-bold text-green-400">84.5%</p>
            </div>
            <div className="border-l border-[#2d3748] pl-12">
               <p className="text-[10px] text-gray-500 font-bold tracking-widest mb-1.5 uppercase">Active Alerts</p>
               <p className="text-2xl font-bold text-orange-400 flex items-center">
                  3 Critical
               </p>
            </div>
         </div>
      </div>
    </div>
  );
}

function DashboardView() {
   return (
     <div className="fade-in max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-gray-100 tracking-tight mb-8">Dashboard</h2>
        <div className="grid grid-cols-4 gap-6 mb-6">
           <div className="bg-[#151921] border border-[#2d3748] p-6 rounded-xl flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                 <p className="text-xs font-bold text-gray-400 tracking-wide uppercase">Total Revenue</p>
                 <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div>
              </div>
              <div>
                 <h3 className="text-4xl font-bold text-white mb-2">$248,500</h3>
              </div>
           </div>
        </div>
     </div>
   );
}

function BookingsView() {
   return (
      <div className="fade-in max-w-7xl mx-auto flex flex-col h-full">
        <div className="flex justify-between items-end mb-8 shrink-0">
          <div>
            <h2 className="text-3xl font-semibold text-gray-100 tracking-tight mb-2">Booking Engine</h2>
            <p className="text-gray-400 text-sm">Manage global fleet assignments and rental timelines.</p>
          </div>
        </div>
      </div>
   );
}

export default App;
