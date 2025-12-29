
import React, { useState, useEffect, useMemo } from 'react';
import Navigation from './components/Navigation';
import HospitalCard from './components/HospitalCard';
import { HOSPITALS, CITIES, SPECIALTIES, MOCK_CASES } from './data/mockData';
import { Hospital, PatientCase, InsuranceType } from './types';
import { analyzeSymptomsAndMatchHospitals, interpretMedicalReport } from './services/geminiService';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedInsurance, setSelectedInsurance] = useState<InsuranceType | ''>('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [cases, setCases] = useState<PatientCase[]>(MOCK_CASES);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [conciergeMsg, setConciergeMsg] = useState('');

  // Filters
  const filteredHospitals = useMemo(() => {
    return HOSPITALS.filter(h => {
      const matchesSearch = h.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          h.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCity = selectedCity ? h.city === selectedCity : true;
      const matchesInsurance = selectedInsurance ? h.insuranceAccepted.includes(selectedInsurance as any) : true;
      const matchesSpecialty = selectedSpecialty ? h.specialties.includes(selectedSpecialty) : true;
      return matchesSearch && matchesCity && matchesInsurance && matchesSpecialty;
    });
  }, [searchQuery, selectedCity, selectedInsurance, selectedSpecialty]);

  const handleAiAssistant = async () => {
    if (!searchQuery) return;
    setIsAiLoading(true);
    const result = await analyzeSymptomsAndMatchHospitals(searchQuery, JSON.stringify(HOSPITALS));
    setAiAnalysis(result);
    setIsAiLoading(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setUploadedFiles(Array.from(e.target.files));
      alert("Reports uploaded successfully. Our medical team and AI will analyze them for you.");
    }
  };

  const triggerConcierge = () => {
    const newCase: PatientCase = {
      id: `case-${Date.now()}`,
      patientName: "John Doe (Demo)",
      diagnosis: "General Inquiry / Admission Needed",
      insuranceId: "PENDING",
      insuranceType: selectedInsurance as any || 'Self Pay',
      status: 'Case Received',
      updatedAt: new Date().toISOString()
    };
    setCases([newCase, ...cases]);
    alert("Team notified! A specialist will call you in 5-10 minutes.");
  };

  const renderHome = () => (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center px-4 overflow-hidden rounded-3xl mx-4 lg:mx-8">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/medical-tech/1600/900" 
            className="w-full h-full object-cover brightness-[0.3]"
            alt="Hero Background"
          />
        </div>
        <div className="relative z-10 max-w-3xl text-white ml-8">
          <div className="inline-block bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold mb-4 uppercase tracking-widest">
            Now Serving 13+ Districts in AP
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Guiding You to the <span className="text-emerald-400">Right Hospital</span>, Right Now.
          </h1>
          <p className="text-lg text-slate-300 mb-8 max-w-xl">
            Streamlined hospital discovery for YSR Aarogyasri, Ayushman Bharat, and Private care. Real-time beds, secure report uploads, and expert concierge support.
          </p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => setCurrentTab('search')} className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg shadow-emerald-900/40">
              Find Nearby Hospital
            </button>
            <button onClick={() => setCurrentTab('concierge')} className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-8 py-4 rounded-xl font-bold transition-all border border-white/20">
              Admission Concierge
            </button>
          </div>
        </div>
      </section>

      {/* Quick Search */}
      <section className="max-w-7xl mx-auto px-4 -mt-24 relative z-20">
        <div className="bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 space-y-2 w-full">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">Location</label>
            <select 
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 transition-all bg-slate-50"
            >
              <option value="">All Andhra Pradesh</option>
              {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="flex-1 space-y-2 w-full">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">Insurance</label>
            <select 
              value={selectedInsurance}
              onChange={(e) => setSelectedInsurance(e.target.value as any)}
              className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 transition-all bg-slate-50"
            >
              <option value="">Any Insurance</option>
              <option value="Aarogyasri">Dr. YSR Aarogyasri</option>
              <option value="Ayushman Bharat">Ayushman Bharat (PM-JAY)</option>
              <option value="Private">Private / Corporate</option>
            </select>
          </div>
          <div className="flex-1 space-y-2 w-full">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">Specialty</label>
            <select 
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 transition-all bg-slate-50"
            >
              <option value="">What do you need?</option>
              {SPECIALTIES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <button 
            onClick={() => setCurrentTab('search')}
            className="bg-slate-900 text-white h-[48px] px-8 rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
          >
            <i className="fas fa-search"></i> Search
          </button>
        </div>
      </section>

      {/* Trust & Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Built by Medical & Tech Experts</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Combining deep healthcare knowledge with advanced security to ensure you receive the best care under government schemes and beyond.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-emerald-50 p-8 rounded-3xl border border-emerald-100 flex flex-col items-center text-center group hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 bg-emerald-600 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-lg shadow-emerald-200">
              <i className="fas fa-shield-alt"></i>
            </div>
            <h3 className="text-xl font-bold mb-3 text-emerald-900">Aarogyasri Experts</h3>
            <p className="text-emerald-700/80">Specialized assistance for AP Government schemes, ensuring smooth paperwork and zero-cost treatment.</p>
          </div>
          <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 flex flex-col items-center text-center group hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-lg shadow-blue-200">
              <i className="fas fa-brain"></i>
            </div>
            <h3 className="text-xl font-bold mb-3 text-blue-900">AI-Powered Matching</h3>
            <p className="text-blue-700/80">Our proprietary AI matches your diagnosis with the highest-rated network hospitals for better outcomes.</p>
          </div>
          <div className="bg-purple-50 p-8 rounded-3xl border border-purple-100 flex flex-col items-center text-center group hover:-translate-y-1 transition-transform">
            <div className="w-16 h-16 bg-purple-600 text-white rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-lg shadow-purple-200">
              <i className="fas fa-user-md"></i>
            </div>
            <h3 className="text-xl font-bold mb-3 text-purple-900">Concierge Support</h3>
            <p className="text-purple-700/80">Human liaisons at the hospital to handle bed confirmation and insurance desk coordination.</p>
          </div>
        </div>
      </section>

      {/* Floating Action for Mobile */}
      <div className="fixed bottom-8 right-8 z-50 md:hidden">
        <button 
          onClick={triggerConcierge}
          className="w-16 h-16 bg-rose-600 text-white rounded-full shadow-2xl flex items-center justify-center text-2xl animate-bounce"
        >
          <i className="fas fa-phone-alt"></i>
        </button>
      </div>
    </div>
  );

  const renderSearch = () => (
    <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full lg:w-72 space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <i className="fas fa-filter text-emerald-600"></i> Filters
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase block mb-2">City</label>
              <select 
                value={selectedCity} 
                onChange={e => setSelectedCity(e.target.value)}
                className="w-full p-2 text-sm rounded-lg border border-slate-200 focus:ring-emerald-500"
              >
                <option value="">All Cities</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase block mb-2">Insurance</label>
              <div className="space-y-2">
                {['Aarogyasri', 'Ayushman Bharat', 'Private'].map(ins => (
                  <label key={ins} className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="insurance"
                      checked={selectedInsurance === ins}
                      onChange={() => setSelectedInsurance(ins as any)}
                      className="text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-sm text-slate-600 group-hover:text-emerald-600 transition-colors">{ins}</span>
                  </label>
                ))}
                <button onClick={() => setSelectedInsurance('')} className="text-xs text-rose-500 font-semibold mt-2">Clear Insurance</button>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase block mb-2">Facility Type</label>
              <div className="flex gap-2">
                <button className="flex-1 py-1 px-2 border border-slate-200 rounded text-xs font-medium hover:bg-slate-50">Private</button>
                <button className="flex-1 py-1 px-2 border border-slate-200 rounded text-xs font-medium hover:bg-slate-50">Govt</button>
              </div>
            </div>
          </div>
        </div>

        {/* AI Helper Card */}
        <div className="bg-slate-900 p-6 rounded-2xl shadow-xl text-white relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="font-bold mb-2 flex items-center gap-2">
              <i className="fas fa-magic text-emerald-400"></i> Smart Matching
            </h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">Describe your symptoms or diagnosis, and our AI will recommend the best hospital from our network.</p>
            <input 
              type="text" 
              placeholder="e.g. Chest pain with sweating..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-3 bg-white/10 rounded-xl text-sm border border-white/20 focus:outline-none focus:bg-white/20 mb-3"
            />
            <button 
              onClick={handleAiAssistant}
              disabled={isAiLoading}
              className="w-full bg-emerald-600 py-2 rounded-xl text-sm font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
            >
              {isAiLoading ? <i className="fas fa-circle-notch animate-spin"></i> : <i className="fas fa-brain"></i>}
              {isAiLoading ? 'Analyzing...' : 'Ask AI'}
            </button>
          </div>
          <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-emerald-500/20 rounded-full blur-2xl"></div>
        </div>
      </aside>

      {/* Main Grid */}
      <main className="flex-1">
        {aiAnalysis && (
          <div className="mb-8 p-6 bg-emerald-50 border border-emerald-100 rounded-3xl animate-in slide-in-from-top-4 duration-500">
             <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-emerald-900 flex items-center gap-2">
                  <i className="fas fa-sparkles"></i> AI Recommendation
                </h3>
                <button onClick={() => setAiAnalysis(null)} className="text-emerald-400 hover:text-emerald-600">
                  <i className="fas fa-times"></i>
                </button>
             </div>
             <div className="prose prose-sm prose-emerald max-w-none text-emerald-800/80 whitespace-pre-line">
               {aiAnalysis}
             </div>
          </div>
        )}

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-800">
            Found <span className="text-emerald-600">{filteredHospitals.length}</span> Hospitals
          </h2>
          <div className="flex gap-2">
            <button className="p-2 text-slate-400 hover:text-emerald-600"><i className="fas fa-th-large"></i></button>
            <button className="p-2 text-slate-400 hover:text-emerald-600"><i className="fas fa-list"></i></button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredHospitals.map(h => (
            <HospitalCard key={h.id} hospital={h} onSelect={(hos) => alert(`Contacting ${hos.name}...`)} />
          ))}
          {filteredHospitals.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mx-auto mb-4 text-3xl">
                <i className="fas fa-hospital-alt"></i>
              </div>
              <h3 className="text-xl font-bold text-slate-400">No Hospitals Found</h3>
              <p className="text-slate-400">Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );

  const renderDashboard = () => (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Profile & Cards */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">JD</div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">John Doe</h2>
                <p className="text-sm text-slate-500">+91 98765 43210</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 uppercase">Aarogyasri Status</span>
                <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-[10px] font-bold">ELIGIBLE</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 uppercase">Health Card ID</span>
                <span className="text-sm font-bold text-slate-700 tracking-wider">APSRI-88229</span>
              </div>
            </div>
            <button className="w-full mt-6 py-3 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 text-sm font-bold hover:bg-slate-50 transition-colors">
              Update Profile
            </button>
          </div>

          <div className="bg-rose-600 p-6 rounded-3xl shadow-xl text-white">
            <h3 className="text-lg font-bold mb-2">Need Urgent Help?</h3>
            <p className="text-rose-100 text-sm mb-4">Our specialized team can fast-track your admission and paperwork.</p>
            <button 
              onClick={triggerConcierge}
              className="w-full bg-white text-rose-600 py-3 rounded-xl font-bold shadow-lg shadow-rose-900/20 active:scale-95 transition-all"
            >
              Notify Concierge Team
            </button>
          </div>
        </div>

        {/* Case Tracking */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900">Active Medical Cases</h3>
              <button className="text-sm font-bold text-emerald-600 flex items-center gap-1">
                <i className="fas fa-plus-circle"></i> New Case
              </button>
            </div>
            <div className="divide-y divide-slate-50">
              {cases.length > 0 ? cases.map(c => (
                <div key={c.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-slate-800">{c.diagnosis}</h4>
                        <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded font-bold uppercase">{c.insuranceType}</span>
                      </div>
                      <p className="text-xs text-slate-400">Case ID: {c.id} • Updated: {new Date(c.updatedAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                       <div className="text-xs font-bold text-emerald-600 px-3 py-1 bg-emerald-50 rounded-full inline-block border border-emerald-100">
                        {c.status}
                       </div>
                    </div>
                  </div>
                  
                  {/* Stepper for status */}
                  <div className="relative mt-8">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2"></div>
                    <div className="relative z-10 flex justify-between">
                      {['Received', 'Contacted', 'Admission', 'Admitted'].map((step, idx) => {
                        const isActive = idx <= (c.status === 'Case Received' ? 0 : c.status === 'Hospital Contacted' ? 1 : c.status === 'Admission Confirmed' ? 2 : 3);
                        return (
                          <div key={step} className="flex flex-col items-center">
                            <div className={`w-4 h-4 rounded-full border-2 ${isActive ? 'bg-emerald-600 border-emerald-600 scale-125' : 'bg-white border-slate-200'}`}></div>
                            <span className={`text-[10px] mt-2 font-bold ${isActive ? 'text-emerald-600' : 'text-slate-400'} uppercase tracking-tighter`}>{step}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )) : (
                <div className="p-12 text-center text-slate-400 italic">No active cases found.</div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Medical Documents</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="border-2 border-dashed border-slate-200 rounded-2xl aspect-square flex flex-col items-center justify-center p-4 cursor-pointer hover:border-emerald-300 hover:bg-emerald-50 transition-all relative">
                <input 
                  type="file" 
                  multiple 
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-2 group-hover:bg-emerald-200 group-hover:text-emerald-600">
                  <i className="fas fa-cloud-upload-alt"></i>
                </div>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Upload Reports</span>
              </div>
              {uploadedFiles.map((f, i) => (
                <div key={i} className="bg-slate-50 rounded-2xl aspect-square p-4 flex flex-col items-center justify-center text-center relative border border-slate-100 group">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-2">
                    <i className="fas fa-file-pdf"></i>
                  </div>
                  <span className="text-[10px] font-medium text-slate-600 truncate w-full px-2">{f.name}</span>
                  <div className="absolute inset-0 bg-slate-900/80 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button className="text-white text-xs hover:text-emerald-400"><i className="fas fa-eye"></i></button>
                    <button className="text-white text-xs hover:text-rose-400"><i className="fas fa-trash"></i></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderConcierge = () => (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <div className="inline-block bg-rose-100 text-rose-600 p-3 rounded-2xl text-2xl mb-4">
          <i className="fas fa-headset"></i>
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Admission Concierge</h2>
        <p className="text-slate-500">Fast-track your hospital admission with our expert liaisons. We handle the paperwork, so you can focus on healing.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 space-y-6">
          <h3 className="text-xl font-bold text-slate-800">Submit Admission Request</h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Patient Name</label>
              <input type="text" placeholder="Full Name" className="w-full p-3 rounded-xl border border-slate-200 focus:ring-emerald-500" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Phone</label>
                <input type="tel" placeholder="91+ ..." className="w-full p-3 rounded-xl border border-slate-200 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase block mb-1">District</label>
                <select className="w-full p-3 rounded-xl border border-slate-200 focus:ring-emerald-500">
                  {CITIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase block mb-1">Brief Medical History</label>
              <textarea 
                rows={3} 
                placeholder="Briefly explain the condition..." 
                value={conciergeMsg}
                onChange={e => setConciergeMsg(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 focus:ring-emerald-500"
              />
            </div>
            <div className="bg-rose-50 p-4 rounded-xl border border-rose-100">
               <div className="flex items-center gap-2 text-rose-800 font-bold text-sm mb-1">
                 <i className="fas fa-bolt"></i> Urgent Service
               </div>
               <p className="text-rose-700/70 text-xs">Selecting this will mark your request as HIGH PRIORITY for our team in Vijayawada/Vizag.</p>
            </div>
            <button 
              onClick={triggerConcierge}
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg"
            >
              Request Support Now
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-emerald-600 p-8 rounded-3xl shadow-xl text-white relative overflow-hidden group">
            <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
              <i className="fas fa-video"></i> Tele-Consultation
            </h4>
            <p className="text-emerald-100 text-sm mb-6 leading-relaxed">Speak to our panel of medical experts before visiting a hospital. Get a 2nd opinion from home.</p>
            <button className="bg-white text-emerald-600 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-emerald-50 transition-colors">
              Schedule Video Call <i className="fas fa-arrow-right"></i>
            </button>
            <div className="absolute top-0 right-0 p-4 opacity-10 text-8xl group-hover:scale-110 transition-transform">
               <i className="fas fa-stethoscope"></i>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-4">Concierge Services Include:</h4>
            <ul className="space-y-3">
              {[
                'Bed availability confirmation',
                'Aarogyasri / Ayushman Bharat paperwork',
                'Patient guidance from reception to bed',
                'Discharge summary & follow-up tracking'
              ].map(item => (
                <li key={item} className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-[10px]">
                    <i className="fas fa-check"></i>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navigation currentTab={currentTab} setTab={setCurrentTab} userRole="patient" />
      
      <main className="flex-grow">
        {currentTab === 'home' && renderHome()}
        {currentTab === 'search' && renderSearch()}
        {currentTab === 'dashboard' && renderDashboard()}
        {currentTab === 'concierge' && renderConcierge()}
      </main>

      <footer className="bg-slate-900 text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-emerald-500 p-2 rounded-lg text-white">
                <i className="fas fa-hand-holding-medical"></i>
              </div>
              <span className="text-2xl font-bold tracking-tight">Aarogya Mitra <span className="text-emerald-500">Connect</span></span>
            </div>
            <p className="text-slate-400 max-w-sm mb-6">Empowering people across Andhra Pradesh with seamless healthcare navigation and digital medical records.</p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors"><i className="fab fa-whatsapp"></i></a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-colors"><i className="fab fa-twitter"></i></a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-emerald-400">Quick Links</h4>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Find Hospitals</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tele-Consultation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">YSR Aarogyasri Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Emergency Care</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-emerald-400">Support</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center"><i className="fas fa-phone"></i></div>
                 <span className="text-sm font-bold">1800-XXX-XXXX</span>
              </div>
              <div className="flex items-center gap-3">
                 <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center"><i className="fas fa-envelope"></i></div>
                 <span className="text-sm">help@aarogyamitra.in</span>
              </div>
              <p className="text-[10px] text-slate-500 mt-6 font-medium">© 2025 Aarogya Mitra Connect. Built for Impact.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
