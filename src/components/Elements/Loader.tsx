import { useEffect, useState } from "react";
import Logo from "../../assets/LOGO.svg";

interface LoaderProps {
  onFinish: () => void;
}

const Loader = ({ onFinish }: LoaderProps) => {
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    // Fake loader duration
    const timer = setTimeout(() => {
      setAnimate(false); // trigger split
      setTimeout(onFinish, 700); // remove loader after animation
    }, 2000); // 2 seconds fake loader

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex pointer-events-none">
      {/* Columns */}
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex-1 relative overflow-hidden">
          <div
            className={`absolute top-0 left-0 w-full h-full bg-[#111111] transition-transform duration-700 ${
              !animate
                ? i % 2 === 0
                  ? "-translate-y-full" // 1 & 3 go up
                  : "translate-y-full" // 2 & 4 go down
                : ""
            }`}
          >
            {/* Border line that moves with the column */}
            <div className="absolute right-0 top-0 h-full w-[1px] bg-[#202020]" />
          </div>
        </div>
      ))}

      {/* Logo in center */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src={Logo}
          alt="Logo"
          className={`w-48 h-48 transition-opacity duration-700 ${
            !animate ? "opacity-0" : "opacity-100"
          }`}
          style={{ filter: "brightness(0) invert(1)" }} // make white
        />
      </div>
    </div>
  );
};

export default Loader;
