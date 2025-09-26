import React, {
  forwardRef,
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
} from "react";

interface VideoCanvasSettings {
  comboMode: boolean;
  selectedPalette: string;
  animationConfig: AnimationConfig;
  glowEffect: boolean;
  fontCategory: string;
}

interface VideoCanvasProps {
  lyrics: string[];
  currentLine: number;
  isPlaying: boolean;
  settings: VideoCanvasSettings;
}

interface AnimationConfig {
  type: string;
  intensity: number;
  speed: number;
  direction: "up" | "down" | "left" | "right";
  easing: "ease" | "linear" | "ease-in" | "ease-out" | "ease-in-out";
}

// Enhanced font families with weights and styles
const fontFamilies = {
  cinematic: [
    { class: "font-montserrat", weights: [600, 700, 800], style: "modern" },
    { class: "font-bebas", weights: [400], style: "bold" },
    { class: "font-oswald", weights: [500, 600, 700], style: "condensed" },
    { class: "font-anton", weights: [400], style: "heavy" },
    { class: "font-fjalla", weights: [400], style: "strong" },
    { class: "font-russo", weights: [400], style: "tech" },
    { class: "font-kanit", weights: [500, 600, 700], style: "modern" },
  ],
  handwritten: [
    { class: "font-pacifico", weights: [400], style: "cursive" },
    { class: "font-dancing", weights: [400, 500, 600, 700], style: "elegant" },
    { class: "font-great-vibes", weights: [400], style: "formal" },
    { class: "font-sacramento", weights: [400], style: "casual" },
    { class: "font-amatic", weights: [400, 700], style: "playful" },
    { class: "font-caveat", weights: [400, 500, 600, 700], style: "natural" },
    { class: "font-satisfy", weights: [400], style: "flowing" },
    { class: "font-indie-flower", weights: [400], style: "sketch" },
    { class: "font-shadows", weights: [400], style: "light" },
    { class: "font-kalam", weights: [300, 400, 700], style: "script" },
  ],
  retro: [
    { class: "font-lobster", weights: [400], style: "vintage" },
    { class: "font-fredoka", weights: [400], style: "rounded" },
    { class: "font-archivo", weights: [400], style: "bold" },
    { class: "font-righteous", weights: [400], style: "arcade" },
    {
      class: "font-comfortaa",
      weights: [300, 400, 500, 600, 700],
      style: "modern",
    },
    { class: "font-abril", weights: [400], style: "elegant" },
    {
      class: "font-yanone",
      weights: [300, 400, 500, 600, 700],
      style: "condensed",
    },
  ],
  futuristic: [
    {
      class: "font-orbitron",
      weights: [400, 500, 700, 800, 900],
      style: "tech",
    },
    { class: "font-audiowide", weights: [400], style: "sci-fi" },
    { class: "font-vt323", weights: [400], style: "pixel" },
    {
      class: "font-exo",
      weights: [300, 400, 500, 600, 700, 800, 900],
      style: "modern",
    },
    { class: "font-electrolize", weights: [400], style: "digital" },
    { class: "font-space-mono", weights: [400, 700], style: "mono" },
    { class: "font-aldrich", weights: [400], style: "clean" },
    {
      class: "font-jura",
      weights: [300, 400, 500, 600, 700],
      style: "geometric",
    },
    {
      class: "font-chakra",
      weights: [300, 400, 500, 600, 700],
      style: "angular",
    },
    { class: "font-bai", weights: [300, 400, 500, 600, 700], style: "tech" },
  ],
  minimal: [
    {
      class: "font-roboto",
      weights: [300, 400, 500, 700, 900],
      style: "clean",
    },
    {
      class: "font-inter",
      weights: [300, 400, 500, 600, 700, 800, 900],
      style: "modern",
    },
    { class: "font-poiret", weights: [400], style: "thin" },
    { class: "font-syncopate", weights: [400, 700], style: "condensed" },
    {
      class: "font-outfit",
      weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
      style: "clean",
    },
    {
      class: "font-sora",
      weights: [100, 200, 300, 400, 500, 600, 700, 800],
      style: "elegant",
    },
  ],
  graffiti: [
    { class: "font-permanent", weights: [400], style: "marker" },
    { class: "font-rock-salt", weights: [400], style: "rough" },
    { class: "font-black-ops", weights: [400], style: "military" },
    { class: "font-bangers", weights: [400], style: "comic" },
    { class: "font-bungee", weights: [400], style: "bold" },
    { class: "font-bungee-shade", weights: [400], style: "decorative" },
    { class: "font-creepster", weights: [400], style: "horror" },
  ],
  gaming: [
    { class: "font-press-start", weights: [400], style: "pixel" },
    { class: "font-vt323", weights: [400], style: "retro" },
    { class: "font-wallpoet", weights: [400], style: "arcade" },
    { class: "font-megrim", weights: [400], style: "abstract" },
    {
      class: "font-sarpanch",
      weights: [400, 500, 600, 700, 800, 900],
      style: "bold",
    },
  ],
};

const allFonts = Object.values(fontFamilies).flat();

// Enhanced color classes with better organization
const colorClasses = {
  neon: {
    base: [
      "text-[hsl(var(--neon-cyan))]",
      "text-[hsl(var(--neon-magenta))]",
      "text-[hsl(var(--neon-orange))]",
      "text-[hsl(var(--neon-pink))]",
      "text-[hsl(var(--neon-blue))]",
      "text-[hsl(var(--neon-purple))]",
      "text-[hsl(var(--neon-red))]",
      "text-[hsl(var(--neon-yellow))]",
    ],
    glow: [
      "text-glow-cyan",
      "text-glow-purple",
      "text-glow-pink",
      "text-glow-gold",
    ],
  },
  pastel: {
    base: [
      "text-[hsl(var(--pastel-peach))]",
      "text-[hsl(var(--pastel-lavender))]",
      "text-[hsl(var(--pastel-mint))]",
      "text-[hsl(var(--pastel-blue))]",
      "text-[hsl(var(--pastel-pink))]",
    ],
    glow: ["text-glow-soft", "text-glow-subtle"],
  },
  metallic: {
    base: [
      "text-metallic-smooth",
      "text-[hsl(var(--metallic-gold))]",
      "text-[hsl(var(--metallic-silver))]",
      "text-[hsl(var(--metallic-copper))]",
      "text-[hsl(var(--metallic-bronze))]",
    ],
    glow: ["text-glow-gold", "text-glow-medium"],
  },
  fire: {
    base: [
      "text-fire-smooth",
      "text-[hsl(var(--fire-red))]",
      "text-[hsl(var(--fire-orange))]",
      "text-[hsl(var(--fire-yellow))]",
      "text-[hsl(var(--fire-coral))]",
      "text-[hsl(var(--fire-crimson))]",
    ],
    glow: ["text-glow-medium", "text-glow-intense"],
  },
  ice: {
    base: [
      "text-ice-smooth",
      "text-[hsl(var(--ice-blue))]",
      "text-[hsl(var(--ice-cyan))]",
      "text-[hsl(var(--ice-white))]",
      "text-[hsl(var(--ice-silver))]",
      "text-[hsl(var(--ice-mint))]",
    ],
    glow: ["text-glow-soft", "text-glow-cyan"],
  },
  cinematic: {
    base: ["text-foreground", "text-primary", "text-secondary", "text-accent"],
    glow: ["text-glow-soft", "text-glow-medium", "text-glow-intense"],
  },
};

// Enhanced animation classes with better timing
const animationClasses = {
  "fade-slide": "animate-fade-in-smooth animate-slide-in-smooth",
  "zoom-bounce": "animate-zoom-in animate-scale-glow",
  typewriter:
    "animate-typewriter overflow-hidden whitespace-nowrap border-r-2 border-current",
  glitch: "animate-glitch",
  float: "animate-float-smooth",
  "neon-flicker": "animate-soft-glow animate-glow-pulse",
  "word-reveal": "",
  bounce: "animate-bounce",
  pulse: "animate-pulse",
  shake: "animate-shake",
  "slide-left": "animate-slide-in-from-left",
  "slide-right": "animate-slide-in-from-right",
  flip: "animate-flip-in",
  rainbow: "animate-color-shift",
  breathing: "animate-breathing-glow",
  ripple: "animate-ripple-glow",
  wave: "animate-wave-glow",
};

// Enhanced word animations
const wordAnimationClasses = {
  "fade-in": "animate-fade-in-smooth",
  "slide-up": "animate-slide-up",
  "zoom-in": "animate-zoom-in",
  bounce: "animate-bounce",
  pulse: "animate-pulse",
  flip: "animate-flip-in",
  swing: "animate-swing",
};

export const VideoCanvas = forwardRef<HTMLCanvasElement, VideoCanvasProps>(
  ({ lyrics, currentLine, isPlaying, settings }, ref) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const animationFrameRef = useRef<number>();
    const [displayedLine, setDisplayedLine] = useState("");
    const [currentWords, setCurrentWords] = useState<string[]>([]);
    const [visibleWordCount, setVisibleWordCount] = useState(0);
    const [lineStyle, setLineStyle] = useState({
      font: "font-inter font-semibold",
      color: "text-foreground",
      animation: "animate-fade-in-smooth",
      glow: "",
    });

    // Memoized heavy words detection
    const heavyWords = useMemo(
      () => [
        "love",
        "heart",
        "soul",
        "fire",
        "power",
        "strong",
        "fight",
        "win",
        "champion",
        "king",
        "queen",
        "rani",
        "mena",
        "dil",
        "ishq",
        "forever",
        "eternal",
        "passion",
        "dream",
        "victory",
        "legend",
        "epic",
        "majestic",
      ],
      []
    );

    // Memoized font getter
    const getFontForLine = useCallback(
      (lineIndex: number) => {
        if (settings.fontCategory === "auto") {
          const font = allFonts[lineIndex % allFonts.length];
          return `${font.class} font-${font.weights[Math.floor(Math.random() * font.weights.length)]
            }`;
        } else {
          const categoryFonts =
            fontFamilies[settings.fontCategory as keyof typeof fontFamilies] ||
            allFonts;
          const font = categoryFonts[lineIndex % categoryFonts.length];
          return `${font.class} font-${font.weights[Math.floor(Math.random() * font.weights.length)]
            }`;
        }
      },
      [settings.fontCategory]
    );

    // Memoized color getter
    const getColorForLine = useCallback(
      (lineIndex: number) => {
        const palette =
          colorClasses[settings.selectedPalette as keyof typeof colorClasses] ||
          colorClasses.neon;
        const colors = palette.base;
        return colors[lineIndex % colors.length];
      },
      [settings.selectedPalette]
    );

    // Memoized glow intensity getter
    const getGlowIntensity = useCallback(() => {
      if (!settings.glowEffect) return "";
      const palette =
        colorClasses[settings.selectedPalette as keyof typeof colorClasses] ||
        colorClasses.neon;
      const glows = palette.glow || [
        "text-glow-soft",
        "text-glow-subtle",
        "text-glow-medium",
      ];
      return glows[Math.floor(Math.random() * glows.length)];
    }, [settings.glowEffect, settings.selectedPalette]);

    // Memoized animation getter
    const getAnimationForLine = useCallback(() => {
      return (
        animationClasses[
        settings.animationConfig.type as keyof typeof animationClasses
        ] || "animate-fade-in-smooth"
      );
    }, [settings.animationConfig.type]);


    // Enhanced word-by-word animation handler
    useEffect(() => {
      if (lyrics.length > 0 && currentLine < lyrics.length) {
        const line = lyrics[currentLine];
        const words = line.split(" ");

        setDisplayedLine(line);
        setCurrentWords(words);

        const isWordReveal = settings.animationConfig.type === "word-reveal";

        setLineStyle({
          font: getFontForLine(currentLine),
          color: getColorForLine(currentLine),
          animation: getAnimationForLine(),
          glow: getGlowIntensity(),
        });

        if (isWordReveal) {
          setVisibleWordCount(0);
          const wordInterval = setInterval(() => {
            setVisibleWordCount((prev) => {
              if (prev >= words.length) {
                clearInterval(wordInterval);
                return prev;
              }
              return prev + 1;
            });
          }, 200);

          return () => clearInterval(wordInterval);
        } else {
          setVisibleWordCount(words.length);
        }
      }
    }, [
      currentLine,
      lyrics,
      settings,
      getFontForLine,
      getColorForLine,
      getAnimationForLine,
      getGlowIntensity,
    ]);

    // Enhanced word animation with better performance
    const getWordAnimation = useCallback(
      (index: number, totalWords: number) => {
        if (settings.animationConfig.type === "word-reveal") {
          const animations = Object.values(wordAnimationClasses);
          return animations[index % animations.length];
        }

        if (settings.animationConfig.type in animationClasses) {
          return "";
        }

        const baseAnimations = [
          "animate-fade-in-smooth",
          "animate-slide-up",
          "animate-zoom-in",
        ];
        return baseAnimations[index % baseAnimations.length];
      },
      [settings.animationConfig.type]
    );

    // Enhanced heavy word detection with scoring
    const getWordWeight = useCallback(
      (word: string) => {
        const cleanWord = word.toLowerCase().replace(/[^\w]/g, "");
        const score = heavyWords.reduce((acc, heavyWord) => {
          if (cleanWord.includes(heavyWord.toLowerCase())) {
            return acc + heavyWord.length;
          }
          return acc;
        }, 0);

        return Math.min(score / 10, 1); // Normalize to 0-1
      },
      [heavyWords]
    );

    // Memoized text renderer
    const renderText = useMemo(() => {
      if (!displayedLine) return null;

      const shouldUseComboMode =
        settings.comboMode || settings.animationConfig.type === "word-reveal";

      if (shouldUseComboMode) {
        const words = displayedLine.split(" ");

        return (
          <div className="flex flex-wrap justify-center items-center gap-3 md:gap-4 px-4">
            {words.map((word, index) => {
              const wordFont = getFontForLine(currentLine + index);
              const wordColor = getColorForLine(currentLine + index);
              const isVisible = index < visibleWordCount;
              const glowClass = settings.glowEffect ? getGlowIntensity() : "";
              const wordWeight = getWordWeight(word);
              const isHeavyWord = wordWeight > 0.3;

              // Dynamic sizing based on word importance
              const sizeClass = isHeavyWord
                ? "text-5xl md:text-8xl lg:text-9xl"
                : word.length > 8
                  ? "text-3xl md:text-5xl lg:text-6xl"
                  : "text-4xl md:text-6xl lg:text-7xl";

              const weightClass = isHeavyWord ? "font-black" : "font-bold";
              const scaleClass = isHeavyWord ? "scale-125" : "scale-100";

              return (
                <span
                  key={`${currentLine}-${index}`}
                  className={`
                    ${wordFont} 
                    ${wordColor} 
                    ${sizeClass}
                    ${weightClass}
                    ${scaleClass}
                    ${glowClass}
                    ${isVisible
                      ? getWordAnimation(index, words.length)
                      : "opacity-0 translate-y-8"
                    }
                    transition-all duration-700 ease-out
                    transform-gpu
                    drop-shadow-2xl
                    ${isHeavyWord ? "z-10 relative" : ""}
                  `}
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    transitionDelay: `${index * 0.05}s`,
                    textShadow: isHeavyWord
                      ? `0 0 30px currentColor, 0 0 50px currentColor, 0 0 70px currentColor`
                      : undefined,
                  }}
                >
                  {word}
                  {index < words.length - 1 && "\u00A0"}{" "}
                  {/* Non-breaking space */}
                </span>
              );
            })}
          </div>
        );
      } else {
        // Single line rendering with enhanced effects
        return (
          <div
            className={`
              ${lineStyle.font} 
              ${lineStyle.color} 
              ${lineStyle.animation}
              ${lineStyle.glow}
              text-4xl md:text-7xl lg:text-8xl
              font-bold
              text-center leading-relaxed
              drop-shadow-2xl
              transition-all duration-1000
              transform-gpu
              px-8
            `}
            style={{
              animationDuration: "1.2s",
              animationTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            {displayedLine}
          </div>
        );
      }
    }, [
      displayedLine,
      settings,
      currentLine,
      visibleWordCount,
      getFontForLine,
      getColorForLine,
      getGlowIntensity,
      getWordAnimation,
      getWordWeight,
      lineStyle,
    ]);

    // Cleanup animation frame on unmount
    useEffect(() => {
      return () => {
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    }, []);

    return (
      <div className="relative w-full aspect-video bg-[#00FF00] rounded-lg overflow-hidden shadow-2xl">
        {/* Canvas for recording */}
        <canvas
          ref={ref}
          className="absolute inset-0 w-full h-full opacity-0"
          width={1920}
          height={1080}
        />

        {/* Main text container */}
        <div
          ref={containerRef}
          className="absolute inset-0 flex items-center justify-center p-4 md:p-8 cinematic-bars-gradient"
        >
          <div className="absolute inset-0 overlay-grain-subtle" />
          <div className="absolute inset-0 overlay-lightleak-soft" />
          <div className="relative z-10 max-w-6xl w-full text-center transform-gpu">
            {renderText}
          </div>
        </div>

        {/* Status indicator */}
        <div className="absolute top-4 left-4 flex items-center gap-2 z-20">
          <div
            className={`w-3 h-3 rounded-full ${isPlaying ? "bg-red-500 animate-pulse" : "bg-yellow-400"
              } ring-2 ring-white/50`}
          />
          <span className="text-sm font-mono text-black bg-white/90 px-2 py-1 rounded-lg shadow-lg font-semibold">
            {isPlaying ? "● RECORDING" : "⏸️ PREVIEW"}
          </span>
        </div>

        {/* Timeline */}
        {lyrics.length > 0 && (
          <div className="absolute bottom-4 left-4 right-4 z-20">
            <div className="bg-black/70 backdrop-blur-sm rounded-2xl p-4 shadow-2xl">
              <div className="bg-white/20 rounded-full h-3 mb-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-cyan-400 to-purple-500 h-full rounded-full transition-all duration-500 ease-out shadow-lg"
                  style={{
                    width: `${((currentLine + 1) / lyrics.length) * 100}%`,
                  }}
                />
              </div>
              <div className="flex justify-between items-center text-xs font-mono">
                <div className="flex gap-4">
                  <span className="text-white bg-black/50 px-2 py-1 rounded">
                    Line {currentLine + 1}/{lyrics.length}
                  </span>
                  <span className="text-white bg-black/50 px-2 py-1 rounded">
                    {Math.round(((currentLine + 1) / lyrics.length) * 100)}%
                  </span>
                </div>
                <div className="text-white/80">
                  <span className="bg-black/50 px-2 py-1 rounded">
                    {settings.selectedPalette.toUpperCase()} |{" "}
                    {settings.fontCategory.toUpperCase()} |{" "}
                    {settings.animationConfig.type
                      .replace("-", " ")
                      .toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FPS counter for performance monitoring */}
        <div className="absolute top-4 right-4 z-20">
          <span className="text-xs font-mono text-black bg-white/90 px-2 py-1 rounded-lg">
            FPS: <FPSCounter />
          </span>
        </div>
      </div>
    );
  }
);

// FPS counter component
const FPSCounter: React.FC = () => {
  const [fps, setFps] = useState(0);
  const frameCount = useRef(0);
  const lastTime = useRef(performance.now());

  useEffect(() => {
    const updateFPS = () => {
      frameCount.current++;
      const currentTime = performance.now();

      if (currentTime - lastTime.current >= 1000) {
        setFps(
          Math.round(
            (frameCount.current * 1000) / (currentTime - lastTime.current)
          )
        );
        frameCount.current = 0;
        lastTime.current = currentTime;
      }

      requestAnimationFrame(updateFPS);
    };

    const animationId = requestAnimationFrame(updateFPS);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <span className={fps < 30 ? "text-red-600 font-bold" : "text-green-600"}>
      {fps}
    </span>
  );
};

VideoCanvas.displayName = "VideoCanvas";
