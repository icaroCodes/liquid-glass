import { useEffect, useRef } from 'react';
import { LiquidGlass } from '@ybouane/liquidglass';

function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let instance: any = null;

    const initGlass = async () => {
      if (!rootRef.current) return;
      
      const glassElements = rootRef.current.querySelectorAll('.glass');
      
      instance = await LiquidGlass.init({
        root: rootRef.current,
        glassElements: Array.from(glassElements) as HTMLElement[],
      });
    };

    initGlass();

    return () => {
      if (instance && typeof instance.destroy === 'function') {
        instance.destroy();
      }
    };
  }, []);

  return (
    <div ref={rootRef} className="relative w-screen h-screen flex items-center justify-center overflow-hidden">
      {/* Background inside root so the shader can capture it */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: "url('/mackbook.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Glass Button (direct child of root) */}
      <button
        className="glass z-10 px-10 py-5 text-white/90 text-xl font-medium tracking-[0.2em] rounded-3xl cursor-pointer"
        data-config={JSON.stringify({
          button: true,
          floating: true,
          blurAmount: 0.07,
          refraction: 1.08,
          chromAberration: 0.05,
          edgeHighlight: 0.05,
          specular: 0,
          fresnel: 1,
          distortion: 0,
          cornerRadius: 40,
          zRadius: 40,
          opacity: 1,
          saturation: 0,
          brightness: 0,
          shadowOpacity: 0.3,
          shadowSpread: 10,
          bevelMode: 0
        })}
      >
        L I Q U I D
      </button>
    </div>
  );
}

export default App;