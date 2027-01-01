import { useEffect, useState } from 'react';

export function BootScreen() {
  const [hidden, setHidden] = useState<boolean>(false);

  useEffect(() => {
    let timerId: number | undefined;

    const scheduleHide = () => {
      timerId = window.setTimeout(() => {
        setHidden(true);
      }, 1100);
    };

    if (document.readyState === 'complete') {
      scheduleHide();
    } else {
      window.addEventListener('load', scheduleHide, { once: true });
    }

    return () => {
      window.removeEventListener('load', scheduleHide);
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[9999] grid place-items-center bg-[#030406] transition-[opacity,visibility] duration-500 ease-in-out ${
        hidden ? 'invisible pointer-events-none opacity-0' : 'visible opacity-100'
      }`}
      aria-hidden={hidden}
    >
      <div className="w-[min(560px,88vw)] text-center">
        <div className="font-display text-[clamp(2rem,6vw,4.6rem)] tracking-[0.28em]">
          ZYREX
        </div>
        <div className="mt-[0.8rem] mb-[1.8rem] font-jp tracking-[0.4em] text-[#778492]">
          魂の世界へ
        </div>
        <div className="h-[2px] overflow-hidden bg-[#19212a]">
          <span className="block h-full w-0 bg-gradient-to-r from-reishi-red to-reishi-blue animate-boot-load" />
        </div>
        <small className="mt-[0.8rem] block tracking-[0.18em] text-[#65717e]">
          SOUL REAPER ARCHIVE · INITIALIZING
        </small>
      </div>
    </div>
  );
}
