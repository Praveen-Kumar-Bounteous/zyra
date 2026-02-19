import { Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center justify-between px-4">

        {/* LEFT: Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-black text-white font-bold">
            Z
          </div>

          {/* Hide text on very small screens */}
          <span className="text-lg font-bold tracking-tight hidden sm:block">
            Zyra
          </span>
        </div>

        {/* RIGHT: Settings + Profile */}
        <div className="flex items-center gap-3">

          {/* Settings */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/project/settings")}
          >
            <Settings className="h-5 w-5" />
            <span className="sr-only">Settings</span>
          </Button>

          {/* Profile Avatar */}
          <div className="h-8 w-8 rounded-full bg-slate-200 border flex items-center justify-center text-xs font-bold cursor-pointer hover:opacity-80">
            PK
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
