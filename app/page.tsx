import DashboardCard from "@/components/Dashboard/DashboardCard";
import { Folder, MessageCircle, Newspaper, User } from "lucide-react";
import PostsTable from "@/components/posts/PostsTable";
import AnalyticsChart from "@/components/Dashboard/AnalyticsChart";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="flex">
        {/* Sidebar column */}
        <div className="hidden md:block h-[100vh] w-[300px]">
          <Sidebar />
        </div>
        {/* Main content column */}
        <div className="p-5 w-full md:max-w-[1140px]">
          <div className="flex flex-col md:flex-row justify-between gap-5 mb-5">
            <DashboardCard
              title="Posts"
              count={100}
              icon={<Newspaper className="text-slate-500" size={72} />}
            />
            <DashboardCard
              title="Categories"
              count={12}
              icon={<Folder className="text-slate-500" size={72} />}
            />
            <DashboardCard
              title="Users"
              count={750}
              icon={<User className="text-slate-500" size={72} />}
            />
            <DashboardCard
              title="Comments"
              count={1200}
              icon={<MessageCircle className="text-slate-500" size={72} />}
            />
          </div>
          <AnalyticsChart />
          <PostsTable title="latest post " />
        </div>
      </div>
    </>
  );
}
