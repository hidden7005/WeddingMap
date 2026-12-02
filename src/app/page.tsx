import { Suspense } from "react";
import MapApp from "@/components/MapApp";
import Splash from "@/components/Splash";

export default function Home() {
  return (
    <>
      <Splash />
      <Suspense>
        <MapApp />
      </Suspense>
    </>
  );
}
