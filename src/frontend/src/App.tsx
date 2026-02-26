import { PlayerProvider, usePlayer } from "./context/PlayerContext";
import HomeView from "./components/HomeView";
import PlayerView from "./components/PlayerView";
import MiniPlayer from "./components/MiniPlayer";
import { Toaster } from "@/components/ui/sonner";

function AppInner() {
  const { view } = usePlayer();

  return (
    <>
      {/* Fixed full-screen background — never changes */}
      <div
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: "url('/assets/uploads/BLUE-MOON-L-1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Atmospheric dark overlay for readability */}
        <div className="absolute inset-0 bg-black/50" />
        {/* Subtle gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
      </div>

      {/* App content */}
      <div className="relative z-10 h-screen overflow-hidden">
        {view === "home" ? (
          <>
            <HomeView />
            <MiniPlayer />
          </>
        ) : (
          <PlayerView />
        )}
      </div>

      <Toaster />
    </>
  );
}

export default function App() {
  return (
    <PlayerProvider>
      <AppInner />
    </PlayerProvider>
  );
}
