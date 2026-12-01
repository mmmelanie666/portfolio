import React, { useEffect, useState } from 'react';
import { PixelCloseGlyph } from '@/components/win98/Win98Icons';
import { playMouseClick } from '@/utils/retroSound';

const STORAGE_KEY = 'melanchonie_cookie_consent_v1';

export const CookieNotice: React.FC = () => {
  const [accepted, setAccepted] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      return window.localStorage.getItem(STORAGE_KEY) === 'accepted';
    } catch {
      return false;
    }
  });
  const [visible, setVisible] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);

  useEffect(() => {
    if (accepted) return;
    const timer = window.setTimeout(() => {
      setVisible(true);
    }, 1100);
    return () => window.clearTimeout(timer);
  }, [accepted]);

  useEffect(() => {
    if (!policyOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        playMouseClick();
        setPolicyOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [policyOpen]);

  const acceptCookies = () => {
    playMouseClick();
    try {
      window.localStorage.setItem(STORAGE_KEY, 'accepted');
    } catch {
      // Ignore storage errors in private browsing modes
    }
    setAccepted(true);
    setPolicyOpen(false);
  };

  if (accepted && !policyOpen) {
    return null;
  }

  return (
    <>
      {!accepted && visible && !policyOpen && (
        <aside
          role="region"
          aria-label="Уведомление об использовании cookie"
          className="fixed z-[150] left-[10px] right-[10px] mx-auto max-w-[370px] bottom-[calc(52px+env(safe-area-inset-bottom,0px))] min-[1032px]:left-auto min-[1032px]:right-[14px] min-[1032px]:bottom-[14px] min-[1032px]:mx-0 min-[1032px]:w-[310px] win98-root win98-outset p-[3px] shadow-[2px_4px_14px_rgba(0,0,0,0.48)]"
        >
          {/* Classic Win98 titlebar */}
          <div className="bg-gradient-to-r from-[#000080] to-[#1084d0] text-white px-2 py-[3px] flex items-center justify-between gap-2 select-none">
            <span className="flex items-center gap-1.5 min-w-0">
              <svg
                width="13"
                height="13"
                viewBox="0 0 13 13"
                shapeRendering="crispEdges"
                aria-hidden="true"
                className="shrink-0 block"
              >
                <rect x="1" y="0" width="9" height="13" fill="#ffffff" />
                <rect x="9" y="1" width="2" height="12" fill="#c0c0c0" />
                <rect x="2" y="1" width="7" height="1" fill="#000080" />
                <rect x="2" y="3" width="6" height="1" fill="#808080" />
                <rect x="2" y="5" width="7" height="1" fill="#808080" />
                <rect x="2" y="7" width="5" height="1" fill="#808080" />
                <rect x="2" y="9" width="6" height="1" fill="#808080" />
              </svg>
              <span className="font-bold text-[12px] tracking-[0.01em] truncate">cookies.txt</span>
            </span>

            <button
              type="button"
              onClick={acceptCookies}
              aria-label="Закрыть уведомление о cookie"
              className="win98-btn win98-mine-cell w-[18px] h-[16px] p-0 shrink-0"
            >
              <PixelCloseGlyph size={9} />
            </button>
          </div>

          {/* Body */}
          <div className="px-2.5 py-2 flex flex-col gap-2 text-[12px] leading-[1.35] text-black">
            <p className="m-0">
              Я использую файлы cookie и Яндекс.Метрику, чтобы сайт работал лучше. Продолжая
              пользоваться сайтом, вы соглашаетесь с этим.
            </p>
            <div className="flex items-center justify-between gap-3 pt-0.5">
              <button
                type="button"
                onClick={() => {
                  playMouseClick();
                  setPolicyOpen(true);
                }}
                className="win98-mine-cell bg-transparent border-0 p-0 text-[#000080] underline text-[12px] font-normal hover:text-[#1084d0]"
              >
                Подробнее
              </button>
              <button
                type="button"
                onClick={acceptCookies}
                className="win98-btn win98-btn-default px-4 h-[26px] min-[1032px]:h-[24px] text-[12px] font-bold"
              >
                Хорошо
              </button>
            </div>
          </div>
        </aside>
      )}

      {policyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Политика обработки cookie и данных"
          onClick={() => {
            playMouseClick();
            setPolicyOpen(false);
          }}
          className="fixed inset-0 z-[1200] bg-black/55 flex items-center justify-center p-3 win98-root"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] max-h-[82vh] win98-outset p-[3px] flex flex-col shadow-[4px_6px_22px_rgba(0,0,0,0.58)]"
          >
            {/* Titlebar */}
            <div className="bg-gradient-to-r from-[#000080] to-[#1084d0] text-white px-2 py-[3px] flex items-center justify-between gap-2 select-none shrink-0">
              <span className="font-bold text-[12.5px] truncate">Политика cookie — Блокнот</span>
              <button
                type="button"
                onClick={() => {
                  playMouseClick();
                  setPolicyOpen(false);
                }}
                aria-label="Закрыть окно политики cookie"
                className="win98-btn win98-mine-cell w-[20px] h-[18px] p-0 shrink-0"
              >
                <PixelCloseGlyph size={9} />
              </button>
            </div>

            {/* Scrollable Notepad paper */}
            <div className="mt-[3px] p-3 win98-sunken text-[12.5px] leading-[1.45] text-[#111111] overflow-y-auto retro-scrollbar space-y-2.5 select-text">
              <section>
                <h3 className="m-0 mb-1 font-bold text-[13px] text-[#000080]">
                  1. Общие положения
                </h3>
                <p className="m-0">
                  Настоящий документ описывает порядок использования файлов cookie и средств
                  веб-аналитики на сайте-портфолио веб-дизайнера Мелании Ваниосовой (
                  <strong>melanchonie.art</strong>). На сайте нет форм регистрации, оплаты или
                  прямого ввода контактных данных посетителей.
                </p>
              </section>

              <section>
                <h3 className="m-0 mb-1 font-bold text-[13px] text-[#000080]">
                  2. Файлы cookie и Яндекс.Метрика
                </h3>
                <p className="m-0">
                  Для анализа посещаемости и улучшения интерфейса на сайте подключён сервис
                  веб-аналитики Яндекс.Метрика (счётчик № 114759386, ООО «ЯНДЕКС»). Сервис
                  автоматически собирает обезличенные технические данные: файлы cookie, IP-адрес,
                  сведения о браузере и устройстве, источник перехода и обезличенные действия на
                  странице. Подробнее об условиях обработки данных Яндексом — в{' '}
                  <a
                    href="https://yandex.ru/legal/confidential/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#000080] underline hover:text-[#1084d0]"
                  >
                    Политике конфиденциальности Яндекса
                  </a>
                  .
                </p>
              </section>

              <section>
                <h3 className="m-0 mb-1 font-bold text-[13px] text-[#000080]">
                  3. Переходы в мессенджеры и соцсети
                </h3>
                <p className="m-0">
                  Ссылки с кнопками связи ведут на внешние площадки (Telegram @melanchonie и
                  социальные сети). При переходе на сторонние ресурсы действуют правила и политики
                  конфиденциальности этих сервисов.
                </p>
              </section>

              <section>
                <h3 className="m-0 mb-1 font-bold text-[13px] text-[#000080]">
                  4. Управление файлами cookie
                </h3>
                <p className="m-0">
                  Вы можете в любой момент ограничить или отключить сохранение файлов cookie в
                  настройках своего браузера или использовать режим инкогнито. Сайт продолжит
                  работать корректно.
                </p>
              </section>

              <section>
                <h3 className="m-0 mb-1 font-bold text-[13px] text-[#000080]">
                  5. Контакты для вопросов
                </h3>
                <p className="m-0">
                  По любым вопросам, связанным с работой сайта и обработкой технических данных,
                  можно написать в Telegram:{' '}
                  <a
                    href="https://t.me/melanchonie"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#000080] underline hover:text-[#1084d0]"
                  >
                    https://t.me/melanchonie
                  </a>
                  .
                </p>
              </section>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-2 px-1 pb-1 shrink-0">
              <button
                type="button"
                onClick={() => {
                  playMouseClick();
                  setPolicyOpen(false);
                }}
                className="win98-btn px-3.5 h-[28px] text-[12px]"
              >
                Закрыть
              </button>
              <button
                type="button"
                onClick={acceptCookies}
                className="win98-btn win98-btn-default px-4 h-[28px] text-[12px] font-bold"
              >
                Принять и закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
