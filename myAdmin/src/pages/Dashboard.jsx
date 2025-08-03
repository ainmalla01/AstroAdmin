import StatCard from '../components/StatCard';
import ChartSection from '../components/ChartSection';
import Userbarchart from '../components/UserBarChart';
import Peichart from '../components/peichart';
import Activechart from '../components/Activechart';
import AstrocardRate from '../components/AstrocardRate';
import { Sun, Star, Users } from 'lucide-react';
import Header from '../components/Header';
import { div } from 'three/tsl';

const Dashboard = () => {
  const astrologyStats = {
    activeAstrology: 120,
    totalAstrology: 500,
  };

  return (
    <>
    <Header/>
    <div className="h-full overflow-y-auto p-6"> {/* Make this container scrollable */}
      {/* Statistics Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <StatCard
          title="Active Astrology"
          value={astrologyStats.activeAstrology}
          icon={Sun}
          bgColor="bg-blue-100"
          textColor="text-blue-800"
        />
        <StatCard
          title="Total Astrology"
          value={astrologyStats.totalAstrology}
          icon={Star}
          bgColor="bg-purple-100"
          textColor="text-purple-800"
        />
        <StatCard
          title="Total Users"
          value="1500"
          icon={Users}
          bgColor="bg-green-100"
          textColor="text-green-800"
        />
      </section>

      {/* Chart Section */}
      <section className='flex  flex-col gap-4'>
          <div className="flex flex-col lg:flex-row gap-2">
    <div className="flex-1">
      <Userbarchart />
    </div>
    <div className="flex-1">
      <Activechart />
    </div>
  </div>
  <div className="flex flex-col lg:flex-row gap-4">
     <div className="flex-1"> <Peichart /></div>
       
        <div className="flex-1"> <AstrocardRate/></div>
       
        </div>
      </section>
    </div>
    </>
  );
};

export default Dashboard;

