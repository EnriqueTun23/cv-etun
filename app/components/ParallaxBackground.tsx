import { useParallaxBackground } from "~/components/motion/useParallaxBackground";
import background5 from "~/assets/background/background5.png";
import background2 from "~/assets/background/background2.jpg";
import background3 from "~/assets/background/background3.jpg";

export function ParallaxBackground() {
  const root = useParallaxBackground();
  return (
    <div ref={root} className="parallax-background" aria-hidden="true">
      {[background5, background2, background3, background5].map(
        (src, index) => (
          <div key={index} className={`parallax-scene scene-${index}`}>
            <div
              className="scene-image"
              data-depth="0.7"
              style={{ backgroundImage: `url(${src})` }}
            />
            <div className="scene-glow" data-depth="1.3" />
            <div className="scene-dots" data-depth="1.8" />
            <span className="scene-symbol" data-depth="2">
              {index % 2 ? "</>" : "{ }"}
            </span>
          </div>
        ),
      )}
    </div>
  );
}
