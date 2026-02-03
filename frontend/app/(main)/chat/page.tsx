import { Hash } from 'lucide-react';

export default function ChatPage() {
  return (
    <div className="flex-1 flex flex-col h-full relative">
      {/* 헤더 */}
      <div className="h-12 border-b border-gray-200 flex items-center px-4 bg-white flex-shrink-0">
         <Hash size={20} className="text-gray-500 mr-2" />
         <span className="font-bold text-gray-800">일반</span>
      </div>
      
      {/* 컨텐츠 (지금은 빈 공간) */}
      <div className="flex-1 p-6 flex items-center justify-center bg-gray-50">
        <div className="text-center text-gray-400">
            <p className="text-xl font-bold mb-2">👋 채팅 채널에 오신 것을 환영합니다!</p>
            <p className="text-sm">친구들과 실시간 대화를 시작해보세요.</p>
        </div>
      </div>

      {/* 입력창 (껍데기) */}
      <div className="p-4 bg-white">
        <div className="border border-gray-300 rounded-lg h-12 flex items-center px-3 bg-gray-50 text-gray-400">
            메시지를 입력하세요...
        </div>
      </div>
    </div>
  );
}