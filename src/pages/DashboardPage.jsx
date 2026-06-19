import React from 'react';
import Sidebar from '../components/Sidebar';
import TopAppBar from '../components/TopAppBar';
import SummaryGrid from '../components/SummaryGrid';
import ChartsSection from '../components/ChartsSection';
import DetailedMetrics from '../components/DetailedMetrics';
import DashboardFooter from '../components/DashboardFooter';

const DashboardPage = ({ onNavigate }) => {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar Navigation */}
      <Sidebar onNavigate={onNavigate} />

      {/* Main Content */}
      <main className="ml-64 min-h-screen w-full">
        <TopAppBar />
        
        <div className="p-md lg:p-lg space-y-lg max-w-7xl mx-auto">
          {/* Summary Cards */}
          <SummaryGrid />

          {/* Charts Section */}
          <ChartsSection />

          {/* Detailed Metrics */}
          <DetailedMetrics />
        </div>

        {/* Footer */}
        <DashboardFooter />
      </main>
    </div>
  );
};

export default DashboardPage;
