import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="h-screen bg-[#3F0E40] flex flex-col items-center justify-center text-white">
      <div className="text-center space-y-6">
        <h1 className="text-6xl font-black tracking-tighter">CASCORD</h1>
        <p className="text-xl text-gray-300">
          Slack의 깔끔함과 Discord의 기능을 하나로.
        </p>
        
        <div className="flex gap-4 justify-center mt-8">
          {/* 나중에 기능 구현할 로그인 버튼들 */}
          <button className="px-6 py-3 rounded-md bg-[#5d2c5d] hover:bg-[#7a3b7a] transition text-gray-300 cursor-not-allowed">
            로그인 (준비중)
          </button>
          
          {/* ★ 개발용 입장 버튼 (바로 채팅방으로 이동) */}
          <Link 
            href="/chat" 
            className="px-8 py-3 rounded-md bg-white text-[#3F0E40] font-bold text-lg hover:bg-gray-100 transition shadow-lg"
          >
            🚀 CASCORD 입장하기
          </Link>
        </div>
      </div>
    </div>
  );
}