"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { APP_VERSION } from "@/lib/version";

const KEY = "wm_splash_v1";
const MIN_MS = 2000; // 접속 시점부터 최소 2초
const MIN_AFTER_LOAD_MS = 1200; // 화면이 준비된 뒤에도 최소 1.2초
const FADE_MS = 600;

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
    const wait = Math.max(MIN_AFTER_LOAD_MS, MIN_MS - start);
    const t1 = setTimeout(() => setPhase("fade"), wait);
    const t2 = setTimeout(() => setPhase("gone"), wait + FADE_MS);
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
      className={`fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-white transition-opacity duration-[600ms] ${
        phase === "fade" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <img src="/logo-anotherday.png" alt="" className="h-10 w-auto select-none" draggable={false} />
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-[calc(env(safe-area-inset-bottom)+40px)]">
        <p className="text-[13px] font-medium tracking-[0.3em] text-slate-400">WEDDING MAP</p>
        <p className="mt-1.5 text-[11px] text-slate-300">v{APP_VERSION}</p>
      </div>
    </div>
  );
}
