import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";




const MainLayout = ({children}:{children:React.ReactNode}) => {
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
                        {children}
                    </div>
                </div>
            </>
        );
};
 
export default MainLayout;