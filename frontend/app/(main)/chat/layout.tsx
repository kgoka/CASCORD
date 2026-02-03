import { Hash, Volume2, Plus, Search, ChevronDown } from 'lucide-react';

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex w-full h-full">
      
      {/* 🟠 왼쪽: 채널 목록 사이드바 (슬랙 스타일) */}
      <aside className="w-[260px] bg-[#3F0E40] flex flex-col border-r border-[#5d2c5d] text-[#cfc3cf]">
        {/* 헤더 */}
        <div className="h-12 flex items-center justify-between px-4 border-b border-[#5d2c5d] hover:bg-[#350d36] cursor-pointer transition">
          <h2 className="font-bold text-white truncate">CASCORD Project</h2>
          <ChevronDown size={16} />
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-2 custom-scrollbar">
          {/* 텍스트 채널 섹션 */}
          <div className="mb-6">
            <div className="flex items-center justify-between px-2 mb-1 group">
              <span className="text-xs font-bold hover:text-white cursor-pointer">텍스트 채널</span>
              <button className="hover:bg-[#350d36] rounded p-1 text-[#cfc3cf] hover:text-white">
                <Plus size={14} />
              </button>
            </div>
            <ChannelItem name="일반" type="text" active />
            <ChannelItem name="개발-공지" type="text" />
            <ChannelItem name="아이디어" type="text" />
          </div>

          {/* 음성 채널 섹션 */}
          <div>
            <div className="flex items-center justify-between px-2 mb-1 group">
              <span className="text-xs font-bold hover:text-white cursor-pointer">음성 채널</span>
              <button className="hover:bg-[#350d36] rounded p-1 text-[#cfc3cf] hover:text-white">
                <Plus size={14} />
              </button>
            </div>
            <ChannelItem name="회의실 1" type="voice" />
            <ChannelItem name="휴게실" type="voice" />
          </div>
        </div>
      </aside>

      {/* 🔵 가운데: 실제 채팅창 (page.tsx가 들어올 곳) */}
      <section className="flex-1 flex flex-col bg-white min-w-0">
        {children}
      </section>

      {/* 🟣 오른쪽: 접속자 목록 사이드바 */}
      <aside className="w-[240px] bg-[#F8F8F8] border-l border-gray-200 hidden lg:flex flex-col">
        <div className="p-4 border-b border-gray-200 h-12 flex items-center">
            <span className="font-bold text-gray-700 text-sm">접속자 - 3명</span>
        </div>
        <div className="p-3 space-y-4 overflow-y-auto">
            {/* 관리자 그룹 */}
            <div>
                <h3 className="text-xs font-bold text-gray-500 mb-2 uppercase">Admin</h3>
                <UserItem name="나(본인)" status="online" role="admin" />
            </div>
            {/* 팀원 그룹 */}
            <div>
                <h3 className="text-xs font-bold text-gray-500 mb-2 uppercase">Team</h3>
                <UserItem name="친구 A (NAS)" status="online" role="member" />
                <UserItem name="친구 B (AI)" status="idle" role="member" />
            </div>
        </div>
      </aside>

    </div>
  );
}

// 소소한 UI 컴포넌트들
function ChannelItem({ name, type, active }: any) {
  return (
    <div className={`flex items-center px-2 py-1.5 rounded cursor-pointer transition
      ${active ? 'bg-[#1164A3] text-white' : 'hover:bg-[#350d36] hover:text-white'}`}>
      {type === 'text' ? <Hash size={16} className="mr-2 opacity-70"/> : <Volume2 size={16} className="mr-2 opacity-70"/>}
      <span className="truncate text-sm">{name}</span>
    </div>
  )
}

function UserItem({ name, status, role }: any) {
    const color = status === 'online' ? 'bg-green-500' : 'bg-yellow-500';
    return (
        <div className="flex items-center space-x-2 py-1 cursor-pointer hover:bg-gray-200 rounded px-1 transition">
            <div className="relative">
                <div className="w-8 h-8 rounded bg-gray-300"></div>
                <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#F8F8F8] ${color}`}></div>
            </div>
            <div>
                <div className="text-sm font-medium text-gray-700">{name}</div>
                {role === 'admin' && <div className="text-[10px] text-blue-600 font-bold">👑 관리자</div>}
            </div>
        </div>
    )
}