  import React, { useState, useRef, useEffect } from 'react';
  import { motion, useScroll, useTransform, useSpring, useMotionValue, animate } from "framer-motion";
  import { FaChartLine, FaRobot, FaBell, FaShieldAlt, FaUsers, FaMoneyBillWave } from 'react-icons/fa';
  import './App.css';

  const useParticles = (id, count = 30) => {
    useEffect(() => {
      const container = document.getElementById(id);
      if (!container) return;

      const particles = [];
      const colors = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'];

      container.innerHTML = '';

      for (let i = 0; i < count; i++) {
        const size = Math.random() * 6 + 2;
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        container.appendChild(particle);
        particles.push(particle);
      }

      return () => {
        particles.forEach(p => p.remove());
      };
    }, [id, count]);
  };

  const App = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
    const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

    const y1 = useTransform(scrollYProgress, [0, 1], [0, 50]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -30]);
    const rotate = useTransform(scrollYProgress, [0, 1], [0, 5]);

    useParticles('particles-container');

    const progress = useMotionValue(0);
    useEffect(() => {
      animate(progress, 87, { duration: 2, ease: "easeOut" });
    }, [progress]);

    const circumference = 2 * Math.PI * 45;
    const strokeDasharray = circumference;
    const strokeDashoffset = useTransform(progress, value => circumference - (value / 100) * circumference);

    return (
      <div className="app">
        <div id="particles-container" className="particles-bg"></div>

        <motion.div 
          className="orb orb-1"
          animate={{ 
            y: [0, 100, 0],
            x: [0, 50, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="orb orb-2"
          animate={{ 
            y: [0, -80, 0],
            x: [0, -60, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div 
          className="orb orb-3"
          animate={{ 
            y: [0, 70, 0],
            scale: [1, 1.15, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeOut", delay: 5 }}
        />

        {/* Header */}
        <header className="header">
          <div className="container flex-space">
            <motion.div 
              className="logo"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <motion.svg
                width="48"
                height="48"
                viewBox="0 0 100 100"
                className="logo-svg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              >
                <circle cx="50" cy="50" r="45" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5"/>
                <motion.circle 
                  cx="50" 
                  cy="50" 
                  r="35" 
                  fill="none" 
                  stroke="#8b5cf6" 
                  strokeWidth="2"
                  animate={{ 
                    strokeDasharray: ["0, 200", "200, 0"],
                    rotate: 360
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
                <text x="50" y="58" textAnchor="middle" fill="white" fontSize="24" fontWeight="800" fontFamily="system-ui">SP</text>
              </motion.svg>
              <h1 className="logo-text">Pay Vision</h1>
            </motion.div>

            <motion.button
              className="menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              animate={isMenuOpen ? { rotate: 90 } : { rotate: 0 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="menu-icon">
                <motion.span
                  animate={isMenuOpen ? { y: 8, rotate: 45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
                <motion.span
                  animate={isMenuOpen ? { y: -8, rotate: -45 } : { y: 0, rotate: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.button>

            <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
              {['Imkoniyatlar', 'Qanday ishlaydi?', 'Aloqa'].map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item === 'Imkoniyatlar' ? 'features' : item === 'Qanday ishlaydi?' ? 'how-it-works' : 'contact'}`}
                  className="nav-link"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i, type: "spring", damping: 10 }}
                  whileHover={{ 
                    scale: 1.08,
                    color: "#60a5fa",
                    textShadow: "0 0 10px rgba(96, 165, 250, 0.5)"
                  }}
                >
                  {item}
                </motion.a>
              ))}
            </nav>

            <motion.button
              className="btn btn-hologram"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 0 30px rgba(96, 165, 250, 0.7), 0 0 60px rgba(139, 92, 246, 0.5)"
              }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <span>Demo boshlash</span>
            </motion.button>
          </div>
        </header>

        <main className="main">
          <section ref={heroRef} className="hero container">
            <motion.span
              className="badge"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, type: "spring", damping: 10 }}
            >
              <motion.svg width="16" height="16" viewBox="0 0 24 24" className="badge-icon">
                <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </motion.svg>
              HR jarayonlarini aqlli avtomatlashtirish
            </motion.span>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              Xodimlarning maoshini — <span className="highlight-glow">aniq, tez va xatosiz</span> hisoblang
            </motion.h1>

            <motion.p
              className="hero-desc"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Pay Vision Dashboard — KPI, bonus, jarimalarni hisobga oluvchi, statistik tahlil qiluvchi va Telegram orqali xodimlarga maosh haqida xabar yuboruvchi zamonaviy HR yechim.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <motion.button
                className="btn btn-hologram btn-large"
                whileHover={{ 
                  scale: 1.04,
                  boxShadow: "0 0 40px rgba(96, 165, 250, 0.8), 0 0 80px rgba(139, 92, 246, 0.6)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span>Demo versiyasini ko‘rish</span>
              </motion.button>
              <motion.button
                className="btn btn-glass btn-large"
                whileHover={{ 
                  scale: 1.04,
                  background: "rgba(255, 255, 255, 0.2)",
                  backdropFilter: "blur(12px)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                Qo‘llanma (PDF)
              </motion.button>
            </motion.div>

            <motion.div
              className="mockup-3d"
              style={{ y }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
              whileHover={{ scale: 1.03 }}
              drag
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              dragElastic={0.7}
            >
              <div className="mockup-inner">
                <div className="mockup-header">
                  <div className="mockup-controls">
                    <span></span><span></span><span></span>
                  </div>
                  <div className="mockup-title">Pay Vision • Dashboard</div>
                </div>
                
                <div className="mockup-content">
                  {/* Animated KPI Chart */}
                  <div className="chart-container">
                    <svg width="120" height="120" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="#1e293b"
                        strokeWidth="8"
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={strokeDasharray}
                        style={{ strokeDashoffset }}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: 2, ease: "easeOut" }}
                      />
                      <text x="50" y="52" textAnchor="middle" fill="#e2e8f0" fontSize="18" fontWeight="bold">
                        {progress.get().toFixed(0)}%
                      </text>
                      <text x="50" y="68" textAnchor="middle" fill="#94a5b8" fontSize="10">
                        KPI Yakunlandi
                      </text>
                    </svg>
                    <div className="chart-label">Joriy oy KPI</div>
                  </div>

                  <div className="stats-grid">
                    <div className="stat-card">
                      <div className="stat-value">24.5M</div>
                      <div className="stat-label">Umumiy maosh</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-value">+12%</div>
                      <div className="stat-label">Samaradorlik</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-value">98%</div>
                      <div className="stat-label">Xatoliksizlik</div>
                    </div>
                  </div>
                </div>
                
                <div className="mockup-footer">
                  <div className="mockup-footer-item active">📊 Dashboard</div>
                  <div className="mockup-footer-item">👥 Xodimlar</div>
                  <div className="mockup-footer-item">⚙️ Sozlamalar</div>
                </div>
              </div>
            </motion.div>
          </section>

          <section id="features" className="section container">
            <motion.div 
              className="section-header"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.h2
                className="section-title neon"
                animate={{ 
                  textShadow: [
                    "0 0 5px #3b82f6, 0 0 10px #3b82f6",
                    "0 0 10px #8b5cf6, 0 0 20px #8b5cf6",
                    "0 0 5px #3b82f6, 0 0 10px #3b82f6"
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Nima uchun Pay Vision?
              </motion.h2>
              <p className="section-subtitle">
                HR jamoangizni qo‘lda hisob-kitob, Excel xatolari va kechikishlardan ozod qiling.
              </p>
            </motion.div>

            <div className="features-grid">
              {[
                { icon: <FaMoneyBillWave />, title: "Avtomatik Maosh Hisobi", desc: "Asosiy maosh + KPI + Bonus − Jarima → bitta tugma bilan aniqlangan summa.", color: "#3b82f6" },
                { icon: <FaChartLine />, title: "Statistik Tahlil", desc: "Oylik, choraklik, yillik dinamika. Maosh sarfi, samaradorlik, tendentsiyalar.", color: "#10b981" },
                { icon: <FaBell />, title: "Telegram Bildirishnomalar", desc: "Xodimlarga maosh tayyor bo‘lganida avtomatik xabar. Hech narsani esdan chiqarmang!", color: "#f59e0b" },
                { icon: <FaShieldAlt />, title: "Xavfsiz & Moslashuvchan", desc: "GDPR-ga mos. Rolga asoslangan kirish huquqlari. Shaxsiylashtirilgan formulalar.", color: "#8b5cf6" },
                { icon: <FaUsers />, title: "HR va Menejerlar uchun", desc: "HR — hisob-kitob, menejer — jamoasi KPIsini kuzatish. Hamma narsa bitta panel.", color: "#ef4444" },
                { icon: <FaRobot />, title: "Aqlli Integratsiya", desc: "Jira, Trello, Google Sheets, 1C bilan API orqali ulanish imkoniyati.", color: "#06b6d4" },
              ].map((f, i) => (
                <motion.div
                  key={i}
                  className="feature-card-3d"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ 
                    y: -15,
                    transition: { type: "spring", stiffness: 300, damping: 15 }
                  }}
                  style={{ 
                    background: `linear-gradient(145deg, ${f.color}20, ${f.color}05)`,
                    border: `1px solid ${f.color}30`
                  }}
                >
                  <motion.div 
                    className="feature-icon"
                    style={{ background: `${f.color}15`, color: f.color }}
                    whileHover={{ 
                      rotate: 360,
                      scale: 1.2,
                      transition: { type: "spring", stiffness: 260, damping: 20 }
                    }}
                  >
                    {f.icon}
                  </motion.div>
                  <h3 className="feature-title">{f.title}</h3>
                  <p className="feature-desc">{f.desc}</p>
                  <div 
                    className="feature-glow" 
                    style={{ 
                      background: `radial-gradient(circle, ${f.color}30 0%, transparent 70%)` 
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </section>

          <section className="cta-glass container">
            <motion.div
              className="cta-content"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.h2
                className="cta-title"
                animate={{ 
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                HR ishlarini 70% tezlashtiring — bugun boshlang!
              </motion.h2>
              
              <motion.p
                className="cta-desc"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                Demo-ga ro‘yxatdan o‘ting — 14 kunlik bepul sinov muddati hamda maxsus qo‘llab-quvvatlash.
              </motion.p>
              
              <motion.div
                className="cta-buttons"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <motion.button
                  className="btn btn-hologram btn-xl"
                  whileHover={{ 
                    scale: 1.03,
                    boxShadow: "0 0 40px rgba(96, 165, 250, 0.9), 0 0 80px rgba(139, 92, 246, 0.7)"
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Sinovni boshlash (14 kun bepul)</span>
                </motion.button>
              </motion.div>
            </motion.div>
          </section>
        </main>

        <motion.button
          className="fab"
          whileHover={{ scale: 1.1, backgroundColor: "#3b82f6" }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 5V19M5 12H19" stroke="white" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </motion.button>

          <footer id="contact" className="footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-brand">
                <motion.svg
                  width="40"
                  height="40"
                  viewBox="0 0 100 100"
                  className="footer-logo-svg"
                >
                  <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2"/>
                  <text x="50" y="58" textAnchor="middle" fill="white" fontSize="20" fontWeight="800">SP</text>
                </motion.svg>
                <span className="footer-logo-text">Pay Vision</span>
              </div>
              <p className="footer-desc">
                HR jarayonlarini aqlli avtomatlashtirish — xatosiz, oson, ishonchli.
              </p>
            </div>
            
            <div className="footer-bottom">
              <div>© {new Date().getFullYear()} Pay Vision. Barcha huquqlar himoyalangan.</div>
              <div className="footer-links">
                <a href="#">Maxfiylik</a>
                <a href="#">Foydalanish shartlari</a>
                <a href="#">Toshkent, O‘zbekiston</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    );
  };

  export default App;