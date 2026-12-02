"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";

const KEY = "wm_splash_v1";
const MIN_MS = 900;

/**
 * 앱처럼 처음 접속할 때 로고 화면을 잠깐 보여준다.
 * 서버에서 바로 그려지므로 지도 스크립트를 받는 동안에도 흰 화면 대신 로고가 보인다.
 * 같은 탭에서 다시 들어오면(관리자 → 지도 등) 보여주지 않는다.
 */
export default function Splash() {
  const [phase, setPhase] = useState<"show" | "fade" | "gone">("show");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
      sessionStorage.setItem(KEY, "1");
    } catch {}
    if (seen) {
      setPhase("gone");
      return;
    }
    const start = performance.timeOrigin ? Date.now() - performance.timeOrigin : 0;
    const wait = Math.max(0, MIN_MS - start);
    const t1 = setTimeout(() => setPhase("fade"), wait);
    const t2 = setTimeout(() => setPhase("gone"), wait + 450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (phase === "gone") return null;
  return (
    <div
      id="wm-splash"
      aria-hidden
      className={`fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-white transition-opacity duration-[450ms] ${
        phase === "fade" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <img src="/logo-anotherday.png" alt="" className="h-10 w-auto select-none" draggable={false} />
      <p className="mt-4 text-[13px] font-medium tracking-[0.3em] text-slate-400">WEDDING MAP</p>
    </div>
  );
}
