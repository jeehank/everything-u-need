import React from 'react';
import PageLayout from '../components/layout/PageLayout';

const Meetings = () => {
  // Dummy meetings data
  const meetings = [
    { id: 1, title: 'Project Review', date: '2023-10-20', time: '10:00 AM' },
    { id: 2, title: 'Team Sync', date: '2023-10-21', time: '2:00 PM' },
    { id: 3, title: 'Client Meeting', date: '2023-10-22', time: '11:30 AM' },
  ];

  return (
    <PageLayout>
      <div className="container mx-auto p-8">
        <h1 className="text-4xl font-bold text-white mb-8">Schedule Meetings</h1>
        
        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6">
          <div className="grid gap-6">
            {/* Schedule Form */}
            <div className="bg-white/20 rounded-lg p-6">
              <h2 className="text-2xl font-semibold text-white mb-4">New Meeting</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-white mb-2">Title</label>
                  <input 
                    type="text"
                    className="w-full px-4 py-2 rounded-md bg-white/10 text-white border border-white/20"
                    placeholder="Meeting title"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white mb-2">Date</label>
                    <input 
                      type="date"
                      className="w-full px-4 py-2 rounded-md bg-white/10 text-white border border-white/20"
                    />
                  </div>
                  <div>
                    <label className="block text-white mb-2">Time</label>
                    <input 
                      type="time"
                      className="w-full px-4 py-2 rounded-md bg-white/10 text-white border border-white/20"
                    />
                  </div>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition-colors"
                >
                  Schedule Meeting
                </button>
              </form>
            </div>

            {/* Upcoming Meetings */}
            <div className="bg-white/20 rounded-lg p-6">
              <h2 className="text-2xl font-semibold text-white mb-4">Upcoming Meetings</h2>
              <div className="space-y-4">
                {meetings.map((meeting) => (
                  <div 
                    key={meeting.id}
                    className="bg-white/10 p-4 rounded-lg flex justify-between items-center"
                  >
                    <div>
                      <h3 className="text-white font-semibold">{meeting.title}</h3>
                      <p className="text-white/80">{meeting.date} at {meeting.time}</p>
                    </div>
                    <button className="text-red-400 hover:text-red-300">Cancel</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Meetings;