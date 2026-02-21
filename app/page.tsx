import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FDFCF7]">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden select-none">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-[#E8F3E8] rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-[#F5F1E8] rounded-full blur-3xl opacity-50" />
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="max-w-4xl mx-auto px-6 py-8 flex justify-between items-center animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <div className="text-xl font-serif font-bold text-primary tracking-tight">SONG SUNJUNG</div>
          <div className="flex gap-6 text-sm font-medium text-secondary">
            <a href="#about" className="hover:text-primary transition-colors">소개</a>
            <a href="#likes" className="hover:text-primary transition-colors">취향</a>
            <a href="#contact" className="hover:text-primary transition-colors">연락처</a>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="hero" className="section-container flex flex-col md:flex-row items-center gap-12 pt-12 md:pt-24 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="relative w-64 h-64 md:w-80 md:h-80 shrink-0">
            <div className="absolute inset-0 bg-accent rounded-3xl rotate-3 -z-10" />
            <div className="w-full h-full overflow-hidden rounded-3xl border-4 border-white shadow-xl relative backdrop-blur-sm">
              <Image
                src="/profile.png"
                alt="송선정 교수님"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="flex flex-col text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 tracking-tight">
              송선정 <span className="text-primary font-serif">SONG SUNJUNG</span>
            </h1>
            <p className="text-xl md:text-2xl text-secondary font-medium mb-6">
              대학교수 | 만 42세
            </p>
            <p className="text-lg text-gray-700 leading-relaxed max-w-lg mx-auto md:mx-0">
              기술과 학문의 조화를 추구하며, 일상의 소소한 기쁨과 깊이 있는 사유를 사랑합니다.
              자연스러운 삶의 흐름 속에서 새로운 도전을 즐기는 교육자입니다.
            </p>
          </div>
        </section>

        {/* Likes Section */}
        <section id="likes" className="section-container animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="glass-card p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-8 text-primary flex items-center gap-2">
              <span className="w-8 h-px bg-primary/30" />
              좋아하는 것들
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div className="p-6 bg-[#F9F7F2] rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-4">🥗</div>
                <h3 className="text-xl font-bold mb-2">샐러드</h3>
                <p className="text-sm text-secondary leading-relaxed">신선하고 건강한 자연의 맛</p>
              </div>

              <div className="p-6 bg-[#F9F7F2] rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-4">🎶</div>
                <h3 className="text-xl font-bold mb-2">R&B · 클래식</h3>
                <p className="text-sm text-secondary leading-relaxed">부드러운 선율과 시대 초월적 조화</p>
              </div>

              <div className="p-6 bg-[#F9F7F2] rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-3xl mb-4">📚</div>
                <h3 className="text-xl font-bold mb-2">독서</h3>
                <p className="text-sm text-secondary leading-relaxed">새로운 세계를 탐험하고 사유하는 시간</p>
              </div>

              <div className="p-6 bg-[#F9F7F2] rounded-2xl border border-gray-100 hover:shadow-md transition-shadow sm:col-span-2 md:col-span-3">
                <div className="text-3xl mb-4">🧘‍♀️</div>
                <h3 className="text-xl font-bold mb-2">요가와 산책</h3>
                <p className="text-sm text-secondary leading-relaxed">몸과 마음의 평온을 찾는 일상의 루틴</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <footer id="contact" className="section-container text-center pt-12 pb-24 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-2xl font-serif font-bold mb-8">Contact Information</h2>
          <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
            <div className="flex items-center gap-3 px-6 py-4 bg-white/50 border border-white/20 rounded-full shadow-sm">
              <span className="text-primary">📞</span>
              <span className="font-medium">010-9664-0123</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-4 bg-white/50 border border-white/20 rounded-full shadow-sm">
              <span className="text-primary">✉️</span>
              <a href="mailto:a96640123@gmail.com" className="font-medium hover:text-primary transition-colors">
                a96640123@gmail.com
              </a>
            </div>
          </div>
          <p className="mt-16 text-sm text-gray-400 font-medium">
            © 2026 SONG SUNJUNG. All rights reserved.
          </p>
        </footer>
      </div>
    </main>
  );
}
