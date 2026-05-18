import { Sidebar } from "@/components/layout/Sidebar";
import { FloatingSidebar } from "@/components/layout/FloatingSidebar";

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-bg-charcoal">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
      <FloatingSidebar />
    </div>
  );
}
