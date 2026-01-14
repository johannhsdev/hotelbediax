import { useState } from "react";
import { Outlet } from "react-router";
import SideBarPanel from "../components/SideBarPanel/SideBarPanel";

const AdminPanelLayout = () => {
	const [isCollapsed, setIsCollapsed] = useState(false);
	const [isMobileOpen, setIsMobileOpen] = useState(false);

	const toggleSidebar = () => setIsMobileOpen((prev) => !prev);
	const toggleCollapse = () => setIsCollapsed((prev) => !prev);

	return (
		<div className="flex min-h-screen">
			{/* Sidebar móvil */}
			<aside
				className={`
          bg-white shadow-2xl fixed h-full m-1 rounded-r-md z-50 transition-all duration-300
          w-64
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:hidden
        `}>
				<SideBarPanel
					isCollapsed={false}
					isMobileOpen={true}
					toggleSidebar={toggleSidebar}
					toggleCollapse={toggleCollapse}
				/>
			</aside>

			{/* Sidebar escritorio */}
			<aside
				className={`
          md:shadow-2xl md:shadow-slate-200 fixed h-full z-50 transition-all duration-300
          ${isCollapsed ? "w-20" : "w-64"}
          hidden lg:block
        `}>
				<SideBarPanel
					isCollapsed={isCollapsed}
					isMobileOpen={false}
					toggleSidebar={toggleSidebar}
					toggleCollapse={toggleCollapse}
				/>
			</aside>

			{/* Overlay móvil */}
			{isMobileOpen && (
				<div
					className="fixed inset-0 bg-black/30 z-40 lg:hidden"
					onClick={() => setIsMobileOpen(false)}
				/>
			)}

			{/* Main content */}
			<div
				className={`bg-gray-50 dark:bg-linear-to-tl dark:from-[#29274b] dark:via-[#50448b] dark:to-[#322e57] transition-all duration-300 flex-1 ${
					isCollapsed ? "lg:ml-20" : "lg:ml-64"
				} overflow-x-hidden`}>
				{/* Botón de menú móvil */}
				<div className="lg:hidden px-4 pt-4">
					<button onClick={toggleSidebar} className="text-slate-600 text-2xl">
						<i className="pi pi-bars cursor-pointer"></i>
					</button>
				</div>

				<main className="py-6 px-4 w-full max-w-full box-border overflow-x-auto">
					<Outlet />
				</main>
			</div>
		</div>
	);
};

export default AdminPanelLayout;
