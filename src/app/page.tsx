'use client';

import { useState, useEffect, useRef } from 'react';
import { defaultContent } from '@/lib/types';

// 入口加载动画组件
function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [slogan, setSlogan] = useState('');
  const [showSlogan, setShowSlogan] = useState(false);
  
  const slogans = [
    { zh: '让创新无处不在', en: 'Making Innovation Everywhere' },
    { zh: '科技改变世界', en: 'Technology Changes the World' },
    { zh: '想象·创造·未来', en: 'Imagine · Create · Future' },
  ];
  const [sloganIndex, setSloganIndex] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    
    return () => clearInterval(timer);
  }, []);
  
  useEffect(() => {
    if (progress >= 30) {
      setShowSlogan(true);
      let charIndex = 0;
      const currentSlogan = slogans[sloganIndex];
      const fullText = `${currentSlogan.zh} | ${currentSlogan.en}`;
      
      const typeTimer = setInterval(() => {
        if (charIndex <= fullText.length) {
          setSlogan(fullText.slice(0, charIndex));
          charIndex++;
        } else {
          clearInterval(typeTimer);
          setTimeout(() => {
            setSloganIndex(prev => (prev + 1) % slogans.length);
            setSlogan('');
          }, 1500);
        }
      }, 50);
      
      return () => clearInterval(typeTimer);
    }
  }, [progress, sloganIndex]);
  
  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(onComplete, 500);
      return () => clearTimeout(timer);
    }
  }, [progress, onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--color-bg)]">
      {/* 像素网格背景 */}
      <div className="absolute inset-0 pixel-grid opacity-50" />
      
      {/* Logo */}
      <div className="relative z-10 mb-12">
        <div className="flex items-center gap-4">
          <div className="flex gap-1">
            {[0, 1, 2, 3].map(i => (
              <div
                key={i}
                className="w-4 h-4 bg-[var(--color-primary)] pixel-load"
                style={{ animationDelay: `${i * 150}ms` }}
              />
            ))}
          </div>
          <span className="text-3xl font-bold tracking-wider text-white font-pixel">
            GU<span className="text-[var(--color-accent)]">DONG</span>
          </span>
        </div>
      </div>
      
      {/* 进度条 */}
      <div className="relative z-10 w-64 h-1 bg-white/10 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-cyan)] transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      {/* 进度文字 */}
      <div className="mt-4 font-mono text-sm text-[var(--color-text-secondary)]">
        {progress}%
      </div>
      
      {/* 标语 */}
      {showSlogan && (
        <div className="absolute bottom-32 left-0 right-0 text-center">
          <p className="font-pixel text-lg text-[var(--color-text)] typing-effect inline-block px-4">
            {slogan}
          </p>
        </div>
      )}
      
      {/* 像素装饰 */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-50" />
    </div>
  );
}

// 粒子背景组件
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
    alpha: number;
  }>>([]);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const colors = [
      'rgba(139, 92, 246,',  // primary
      'rgba(249, 115, 22,',  // accent
      'rgba(6, 182, 212,',   // cyan
      'rgba(236, 72, 153,',  // pink
    ];
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 60 : 200;
    
    const initParticles = () => {
      particlesRef.current = [];
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 3 + 1,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: Math.random() * 0.5 + 0.2,
        });
      }
    };
    
    resize();
    initParticles();
    
    let animationId: number;
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesRef.current.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + p.alpha + ')';
        ctx.fill();
        
        // 连线
        particlesRef.current.slice(i + 1).forEach(p2 => {
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p.color + (0.1 * (1 - dist / 120)) + ')';
            ctx.stroke();
          }
        });
      });
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    window.addEventListener('resize', () => {
      resize();
      initParticles();
    });
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);
  
  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}

// 语言切换组件
function LanguageToggle({ lang, setLang }: { lang: 'zh' | 'en'; setLang: (l: 'zh' | 'en') => void }) {
  return (
    <div className="fixed top-6 right-6 z-40 flex items-center gap-2 glass rounded-full px-4 py-2">
      <button
        onClick={() => setLang('zh')}
        className={`text-sm font-medium transition-all ${lang === 'zh' ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)] hover:text-white'}`}
      >
        中文
      </button>
      <span className="text-[var(--color-text-muted)]">|</span>
      <button
        onClick={() => setLang('en')}
        className={`text-sm font-medium transition-all ${lang === 'en' ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)] hover:text-white'}`}
      >
        EN
      </button>
    </div>
  );
}

// Hero区域
function HeroSection({ lang }: { lang: 'zh' | 'en' }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 背景渐变 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-bg)] via-[var(--color-bg-secondary)] to-[var(--color-bg)]" />
      
      {/* 中心内容 */}
      <div className="relative z-10 text-center px-6">
        <div className="mb-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="flex gap-1">
              {[0, 1, 2, 3].map(i => (
                <div
                  key={i}
                  className="w-3 h-3 bg-[var(--color-primary)] pixel-float"
                  style={{ animationDelay: `${i * 200}ms` }}
                />
              ))}
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-wider font-pixel">
              GU<span className="text-[var(--color-accent)]">DONG</span>
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-[var(--color-text-secondary)] max-w-xl mx-auto">
            {lang === 'zh' 
              ? '浙江咕咚科技有限公司' 
              : 'Zhejiang Gudong Technology Co., Ltd.'}
          </p>
        </div>
        
        <p className="text-lg md:text-xl text-[var(--color-text)] max-w-2xl mx-auto leading-relaxed">
          {lang === 'zh'
            ? '让创新无处不在 | 科技改变世界 | 想象·创造·未来'
            : 'Making Innovation Everywhere | Technology Changes the World | Imagine · Create · Future'}
        </p>
        
        {/* 装饰像素块 */}
        <div className="absolute -top-20 -left-20 w-40 h-40 border border-[var(--color-primary)]/20 rotate-12 opacity-50" />
        <div className="absolute -bottom-20 -right-20 w-32 h-32 border border-[var(--color-accent)]/20 -rotate-12 opacity-50" />
      </div>
      
      {/* 向下滚动指示 */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-[var(--color-text-muted)] font-pixel">
          {lang === 'zh' ? '向下滚动' : 'SCROLL DOWN'}
        </span>
        <div className="w-6 h-10 border-2 border-[var(--color-text-muted)] rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-[var(--color-primary)] rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}

// WHO区块
function WhoSection({ content, lang }: { content: typeof defaultContent; lang: 'zh' | 'en' }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  
  return (
    <section ref={ref} className="relative py-32 px-6">
      <div className="absolute inset-0 pixel-grid opacity-30" />
      
      <div className={`relative z-10 max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-sm font-pixel rounded-full mb-4">
            01
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text">
            {lang === 'zh' ? content.who.title : content.who.titleEn}
          </h2>
        </div>
        
        <div className="glass rounded-2xl p-8 md:p-12 card-hover">
          <p className="text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed">
            {lang === 'zh' ? content.who.description : content.who.descriptionEn}
          </p>
          
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            {['AI', 'Innovation', 'Immersive Tech', 'Design'].map((tag, i) => (
              <span
                key={tag}
                className="px-4 py-2 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 rounded-full text-sm font-medium"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// WHAT区块
function WhatSection({ content, lang }: { content: typeof defaultContent; lang: 'zh' | 'en' }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  
  return (
    <section ref={ref} className="relative py-32 px-6 bg-[var(--color-bg-secondary)]">
      <div className="absolute inset-0 scanline opacity-30" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-block px-4 py-1 bg-[var(--color-accent)]/10 text-[var(--color-accent)] text-sm font-pixel rounded-full mb-4">
            02
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text">
            {lang === 'zh' ? content.what.title : content.what.titleEn}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {content.what.items.map((item, i) => (
            <div
              key={i}
              className={`glass rounded-2xl p-8 card-hover transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-2xl font-bold mb-3 text-white">
                {lang === 'zh' ? item.title : item.titleEn}
              </h3>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                {lang === 'zh' ? item.desc : item.descEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CULTURE区块
function CultureSection({ content, lang }: { content: typeof defaultContent; lang: 'zh' | 'en' }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  
  return (
    <section ref={ref} className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-primary)]/5 to-transparent" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="inline-block px-4 py-1 bg-[var(--color-cyan)]/10 text-[var(--color-cyan)] text-sm font-pixel rounded-full mb-4">
            03
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text">
            {lang === 'zh' ? content.culture.title : content.culture.titleEn}
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.culture.items.map((item, i) => (
            <div
              key={i}
              className={`text-center p-6 rounded-2xl glass card-hover transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-5xl mb-4 pixel-float" style={{ animationDelay: `${i * 300}ms` }}>
                {item.emoji}
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">
                {lang === 'zh' ? item.title : item.titleEn}
              </h3>
              <p className="text-sm text-[var(--color-text-secondary)]">
                {lang === 'zh' ? item.desc : item.descEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// TEAM区块
function TeamSection({ content, lang }: { content: typeof defaultContent; lang: 'zh' | 'en' }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  
  const teamMembers = [
    { name: 'Alex Chen', role: 'CEO & Founder', roleZh: '创始人', emoji: '👨‍💼' },
    { name: 'Sarah Wang', role: 'CTO', roleZh: '技术总监', emoji: '👩‍💻' },
    { name: 'Mike Liu', role: 'Design Director', roleZh: '设计总监', emoji: '👨‍🎨' },
    { name: 'Lisa Zhang', role: 'AI Research Lead', roleZh: 'AI研发负责人', emoji: '👩‍🔬' },
  ];
  
  return (
    <section ref={ref} className="relative py-32 px-6 bg-[var(--color-bg-secondary)]">
      <div className="absolute inset-0 pixel-grid opacity-20" />
      
      <div className={`relative z-10 max-w-5xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-[var(--color-pink)]/10 text-[var(--color-pink)] text-sm font-pixel rounded-full mb-4">
            04
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text">
            {lang === 'zh' ? content.team.title : content.team.titleEn}
          </h2>
          <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            {lang === 'zh' ? content.team.description : content.team.descriptionEn}
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {teamMembers.map((member, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-6 text-center card-hover transition-all duration-700"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-5xl mb-4">{member.emoji}</div>
              <h3 className="text-lg font-bold text-white">{member.name}</h3>
              <p className="text-sm text-[var(--color-primary)]">
                {lang === 'zh' ? member.roleZh : member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 联系表单
function ContactForm({ content, lang }: { content: typeof defaultContent; lang: 'zh' | 'en' }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // 这里可以添加实际的表单提交逻辑
  };
  
  return (
    <section ref={ref} className="relative py-32 px-6">
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)]/10 to-transparent" />
      
      <div className={`relative z-10 max-w-2xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 neon-text">
            {lang === 'zh' ? content.contact.title : content.contact.titleEn}
          </h2>
          <p className="text-[var(--color-text-secondary)]">
            {lang === 'zh' ? '期待与您交流' : 'We look forward to hearing from you'}
          </p>
        </div>
        
        {submitted ? (
          <div className="glass rounded-2xl p-12 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold mb-2 text-white">
              {lang === 'zh' ? '消息已发送！' : 'Message Sent!'}
            </h3>
            <p className="text-[var(--color-text-secondary)]">
              {lang === 'zh' ? '我们会尽快回复您' : "We'll get back to you soon"}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-[var(--color-text-secondary)]">
                {lang === 'zh' ? '姓名' : 'Name'}
              </label>
              <input
                type="text"
                required
                value={formState.name}
                onChange={e => setFormState(prev => ({ ...prev, name: e.target.value }))}
                className="input-field"
                placeholder={lang === 'zh' ? '请输入您的姓名' : 'Enter your name'}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2 text-[var(--color-text-secondary)]">
                Email
              </label>
              <input
                type="email"
                required
                value={formState.email}
                onChange={e => setFormState(prev => ({ ...prev, email: e.target.value }))}
                className="input-field"
                placeholder={lang === 'zh' ? 'your@email.com' : 'your@email.com'}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2 text-[var(--color-text-secondary)]">
                {lang === 'zh' ? '留言' : 'Message'}
              </label>
              <textarea
                required
                rows={4}
                value={formState.message}
                onChange={e => setFormState(prev => ({ ...prev, message: e.target.value }))}
                className="input-field resize-none"
                placeholder={lang === 'zh' ? '请输入您的留言...' : 'Enter your message...'}
              />
            </div>
            
            <button type="submit" className="btn-primary w-full">
              {lang === 'zh' ? '发送消息' : 'Send Message'}
            </button>
          </form>
        )}
        
        {/* 联系信息 */}
        <div className="mt-12 text-center space-y-4">
          <div className="flex items-center justify-center gap-3 text-[var(--color-text-secondary)]">
            <span>📧</span>
            <a href={`mailto:${content.contact.email}`} className="hover:text-[var(--color-primary)] transition-colors">
              {content.contact.email}
            </a>
          </div>
          <div className="flex items-center justify-center gap-3 text-[var(--color-text-secondary)]">
            <span>📍</span>
            <span>{lang === 'zh' ? content.contact.address : content.contact.addressEn}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer({ lang }: { lang: 'zh' | 'en' }) {
  return (
    <footer className="relative py-12 px-6 border-t border-[var(--color-border)]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              {[0, 1, 2, 3].map(i => (
                <div key={i} className="w-2 h-2 bg-[var(--color-primary)]" />
              ))}
            </div>
            <span className="font-bold font-pixel">
              GU<span className="text-[var(--color-accent)]">DONG</span>
            </span>
          </div>
          
          <p className="text-sm text-[var(--color-text-muted)]">
            {lang === 'zh' 
              ? '© 2024 浙江咕咚科技有限公司. 保留所有权利。' 
              : '© 2024 Zhejiang Gudong Technology Co., Ltd. All rights reserved.'}
          </p>
        </div>
      </div>
    </footer>
  );
}

// 主页面组件
export default function Home() {
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState<'zh' | 'en'>('zh');
  
  if (loading) {
    return <LoadingScreen onComplete={() => setLoading(false)} />;
  }
  
  return (
    <main className="min-h-screen bg-[var(--color-bg)]">
      <ParticleCanvas />
      <LanguageToggle lang={lang} setLang={setLang} />
      
      <HeroSection lang={lang} />
      <WhoSection content={defaultContent} lang={lang} />
      <WhatSection content={defaultContent} lang={lang} />
      <CultureSection content={defaultContent} lang={lang} />
      <TeamSection content={defaultContent} lang={lang} />
      <ContactForm content={defaultContent} lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}
