import Link from 'next/link';
import { MessageCircle, HardDrive, Bot, PenTool, Settings } from 'lucide-react';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-white">
      {/* 🟢 가장 왼쪽: 모듈 스위처 (기능 전환) */}
      <nav className="w-[70px] bg-[#3F0E40] flex flex-col items-center py-4 space-y-4 flex-shrink-0 z-50">
        
        {/* 로고 */}
        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-black text-[#3F0E40] mb-4">
          C
        </div>

        {/* 기능 버튼들 (누르면 해당 폴더의 page.tsx로 이동) */}
        <SidebarIcon icon={<MessageCircle size={24}/>} label="Chat" href="/chat" active />
        <SidebarIcon icon={<HardDrive size={24}/>} label="NAS" href="/nas" />
        <SidebarIcon icon={<Bot size={24}/>} label="AI" href="/ai" />
        <SidebarIcon icon={<PenTool size={24}/>} label="Board" href="/whiteboard" />

        <div className="flex-1" /> {/* 여백 채우기 */}
        
        <SidebarIcon icon={<Settings size={24}/>} label="Set" href="#" />
      </nav>

      {/* 🟡 여기가 친구들이 작업할 내용이 들어가는 곳 */}
      <main className="flex-1 flex overflow-hidden">
        {children}
      </main>
    </div>
  );
}

// 아이콘 버튼 컴포넌트
function SidebarIcon({ icon, label, href, active }: any) {
  return (
    <Link href={href} className="group flex flex-col items-center justify-center w-full">
      <div className={`p-3 rounded-xl transition-all duration-200 
        ${active ? 'bg-[#1164A3] text-white' : 'bg-transparent text-[#cfc3cf] group-hover:bg-[#350d36] group-hover:text-white'}`}>
        {icon}
      </div>
      <span className="text-[10px] text-[#cfc3cf] mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {label}
      </span>
    </Link>
  )
}