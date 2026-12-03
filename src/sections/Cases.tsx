import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cases, type CaseItem } from '@/data/content';
import { SectionTitle } from '@/components/ui/Typography';
import { X, ExternalLink } from 'lucide-react';

export const Cases: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<CaseItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<'all' | 'ai'>('all');

  const visibleCases =
    activeCategory === 'ai' ? cases.filter((item) => item.isAi) : cases;

  // Блокируем скролл страницы, когда открыта модалка с макетом
  useEffect(() => {
    if (selectedCase) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setSelectedCase(null);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [selectedCase]);

  return (
    <section className="pt-[70px] min-[744px]:pt-[100px] lg:pt-[120px] min-[1400px]:pt-[140px] pb-[60px] min-[744px]:pb-[90px] lg:pb-[120px] min-[1400px]:pb-[140px] bg-[#FEF9F4] relative z-20 overflow-x-clip overflow-y-visible" id="cases">
      {/* Верхний блюр-элемент: плавно появляется первым */}
      <div className="absolute inset-x-0 top-0 w-full max-w-[1920px] mx-auto pointer-events-none z-0 overflow-visible transform-gpu translate-z-0">
        <motion.img
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 0.9, scale: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.85, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          src="/stages/stages-1.svg"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute left-1/2 -translate-x-1/2 top-[5px] min-[744px]:top-[10px] w-[320px] min-[744px]:w-[600px] min-[1400px]:w-[760px] h-auto max-w-none -scale-y-100"
        />
      </div>

      <div className="w-full max-w-[1920px] mx-auto px-5 min-[600px]:px-[25px] lg:max-[1399px]:!px-[50px] min-[1400px]:px-[60px] relative z-10">
        
        {/* Заголовок + категории: строго единый отступ снизу */}
        <div className="flex flex-col min-[744px]:flex-row min-[744px]:items-end min-[744px]:justify-between gap-4 mb-[24px] min-[744px]:mb-[36px] min-[1400px]:mb-[48px]">
          <div className="flex items-center gap-2.5 order-2 min-[744px]:order-1">
            {(
              [
                { id: 'all', label: 'Все кейсы' },
                { id: 'ai', label: 'Кейсы с AI' },
              ] as const
            ).map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-5 py-2.5 rounded-full text-[14px] min-[744px]:text-[15px] font-medium transition-colors border cursor-pointer ${
                    isActive
                      ? 'bg-[#FA7250] text-white border-[#FA7250]'
                      : 'bg-[#FEF9F4] text-[#4E1A11] border-[#FA7250]/35 hover:border-[#FA7250]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <SectionTitle delay={0.15} className="order-1 min-[744px]:order-2 text-left min-[744px]:text-right whitespace-nowrap">
            КЕЙСЫ
          </SectionTitle>
        </div>
        
        {/* Сетка: на вертикальных разрешениях (< 1024px и portrait) в 1 колонку во всю ширину, на горизонтальных (1024px+) — по 2 кейса в строку */}
        <div className="grid grid-cols-1 lg:grid-cols-2 portrait:grid-cols-1 gap-[20px] min-[744px]:gap-[28px] lg:gap-[40px] min-[1400px]:gap-[60px] items-start">
          {visibleCases.map((project, index) => {
            const isPlaceholderLink = !project.link || project.link === '#';
            const cardDelay = (index % 2) * 0.12;

            return (
              <motion.div 
                key={project.id}
                initial={{ opacity: 0, y: 48, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.22, margin: "0px 0px -70px 0px" }}
                transition={{
                  duration: 0.8,
                  delay: cardDelay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="w-full relative aspect-square"
              >

                <a 
                  href={project.link !== '#' ? project.link : (project.fullImage || '#')}
                  target={project.link !== '#' ? '_blank' : undefined}
                  rel={project.link !== '#' ? 'noopener noreferrer' : undefined}
                  onClick={(e) => {
                    if (project.fullImage) {
                      e.preventDefault();
                      setSelectedCase(project);
                    } else if (isPlaceholderLink) {
                      e.preventDefault();
                    }
                  }}
                  className="group block relative w-full h-full cursor-pointer"
                >
                  <div className="relative hover:-translate-y-4 transition-transform duration-500 w-full h-full">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      width={1320}
                      height={1320}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain block" 
                    />
                  </div>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Модальное окно для полного просмотра макета */}
      <AnimatePresence>
        {selectedCase && selectedCase.fullImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedCase(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-10 cursor-zoom-out"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[850px] max-h-[90vh] bg-[#FEF9F4] rounded-2xl flex flex-col overflow-hidden border border-[#FA7250]/20 cursor-default"
            >
              {/* Шапка модального окна */}
              <div className="px-5 py-4 border-b border-[#FA7250]/20 flex items-center justify-between shrink-0 bg-[#FEF9F4]/90 backdrop-blur-sm">
                <div>
                  <span className="text-[11px] font-bold uppercase text-[#FA7250] tracking-wider">Макет в Figma</span>
                  <h3 className="text-[18px] sm:text-[22px] font-extrabold text-[#FA7250] leading-tight">
                    {selectedCase.title}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={selectedCase.fullImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 max-[1031px]:min-h-[44px] max-[1031px]:min-w-[44px] max-[1031px]:px-2 text-[13px] font-bold text-[#FA7250] hover:text-[#EB4F2E] transition-colors"
                  >
                    В полный размер <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={() => setSelectedCase(null)}
                    aria-label="Закрыть"
                    className="w-11 h-11 min-[1032px]:w-9 min-[1032px]:h-9 shrink-0 rounded-full bg-[#FA7250] text-[#FEF9F4] flex items-center justify-center hover:bg-[#EB4F2E] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Прокручиваемый макет страницы */}
              <div className="w-full flex-1 overflow-y-auto p-4 sm:p-6 bg-[#FEF9F4] overscroll-contain">
                <img
                  src={selectedCase.fullImage}
                  alt={selectedCase.title}
                  className="w-full h-auto object-contain mx-auto rounded-lg"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
