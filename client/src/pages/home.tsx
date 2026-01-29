import { useState, useEffect, useRef } from "react";

interface WikiArticle {
  title: string;
  extract: string;
  imageUrl: string | null;
}

function generateGibberish(): string {
  const chars = "ąęźżćńółśABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
  const length = Math.floor(Math.random() * 8) + 3;
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export default function Home() {
  const [article, setArticle] = useState<WikiArticle | null>(null);
  const [displayedText, setDisplayedText] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [glitchActive, setGlitchActive] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    fetchRandomArticle();
  }, []);

  useEffect(() => {
    if (!article) return;
    
    let index = 0;
    const text = article.extract;
    let currentDisplay = "";
    let glitchWord = "";
    let glitchPhase = 0; // 0 = normal, 1 = typing glitch, 2 = erasing glitch
    let glitchIndex = 0;
    
    const interval = setInterval(() => {
      // Random visual glitch
      if (Math.random() < 0.03) {
        setGlitchActive(true);
        setTimeout(() => setGlitchActive(false), 80);
      }

      // Glitch word phase
      if (glitchPhase === 1) {
        // Typing the glitch word
        if (glitchIndex < glitchWord.length) {
          currentDisplay += glitchWord[glitchIndex];
          glitchIndex++;
          setDisplayedText(currentDisplay);
          setIsGlitching(true);
        } else {
          // Done typing glitch, start erasing
          glitchPhase = 2;
          glitchIndex = glitchWord.length;
        }
      } else if (glitchPhase === 2) {
        // Erasing the glitch word
        if (glitchIndex > 0) {
          currentDisplay = currentDisplay.slice(0, -1);
          glitchIndex--;
          setDisplayedText(currentDisplay);
        } else {
          // Done erasing, back to normal
          glitchPhase = 0;
          setIsGlitching(false);
        }
      } else {
        // Normal typing
        if (index < text.length) {
          currentDisplay += text[index];
          setDisplayedText(currentDisplay);
          index++;
          
          // Randomly trigger glitch after a space (every ~15 words)
          if (text[index - 1] === ' ' && Math.random() < 0.07) {
            glitchWord = generateGibberish();
            glitchPhase = 1;
            glitchIndex = 0;
          }
        } else {
          clearInterval(interval);
        }
      }
    }, 25);

    return () => clearInterval(interval);
  }, [article]);

  async function fetchRandomArticle() {
    setIsLoading(true);
    try {
      // Fetch multiple random articles for more content
      const responses = await Promise.all([
        fetch("https://en.wikipedia.org/api/rest_v1/page/random/summary"),
        fetch("https://en.wikipedia.org/api/rest_v1/page/random/summary"),
      ]);
      
      const articles = await Promise.all(responses.map(r => r.json()));
      
      // Combine extracts for more text
      const mainArticle = articles[0];
      const extraText = articles[1]?.extract || "";
      
      const combinedExtract = `${mainArticle.extract || ""}\n\n...transmission interrupted...\n\n${extraText}`;
      
      setArticle({
        title: mainArticle.title,
        extract: combinedExtract,
        imageUrl: mainArticle.thumbnail?.source || mainArticle.originalimage?.source || articles[1]?.thumbnail?.source || null,
      });
    } catch (error) {
      setArticle({
        title: "ERROR_404",
        extract: "Connection lost... data corrupted... something is watching... the signal fades but never stops... they are always listening...",
        imageUrl: null,
      });
    }
    setIsLoading(false);
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-green-500 font-mono text-xl animate-pulse">
          ESTABLISHING CONNECTION...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-green-500 font-mono overflow-hidden relative">
      {/* Scanlines overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 255, 0, 0.03) 2px,
            rgba(0, 255, 0, 0.03) 4px
          )`
        }}
      />
      
      {/* Noise overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }}
      />
      
      <div className={`relative z-10 p-8 transition-transform duration-75 ${glitchActive ? 'translate-x-1 skew-x-1' : ''}`}>
        <h1 
          className="text-3xl md:text-5xl mb-8 text-center tracking-widest uppercase"
          style={{ 
            textShadow: glitchActive 
              ? '3px 0 #ff0000, -3px 0 #00ffff' 
              : '0 0 15px rgba(0, 255, 0, 0.6), 0 0 30px rgba(0, 255, 0, 0.3)' 
          }}
          data-testid="text-title"
        >
          [{article?.title}]
        </h1>

        {article?.imageUrl && (
          <div className="flex justify-center mb-8">
            <div className="relative group">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="max-w-lg w-full transition-all duration-300"
                style={{
                  filter: glitchActive 
                    ? 'grayscale(100%) contrast(200%) brightness(40%) hue-rotate(120deg) saturate(2)' 
                    : 'grayscale(100%) contrast(130%) brightness(70%) sepia(20%)',
                  boxShadow: '0 0 40px rgba(0, 255, 0, 0.4), inset 0 0 60px rgba(0, 0, 0, 0.5)'
                }}
                data-testid="img-article"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black opacity-60" />
              <div className="absolute inset-0 border border-green-500/30" />
            </div>
          </div>
        )}

        <div 
          className="max-w-3xl mx-auto text-base md:text-lg leading-loose whitespace-pre-wrap"
          style={{ 
            textShadow: isGlitching 
              ? '0 0 10px rgba(255, 0, 0, 0.8)' 
              : '0 0 8px rgba(0, 255, 0, 0.4)' 
          }}
        >
          <p 
            className={`transition-colors duration-100 ${isGlitching ? 'text-red-500' : 'text-green-500'}`}
            data-testid="text-extract"
          >
            {displayedText}
            <span className="animate-pulse inline-block w-3 h-5 bg-green-500 ml-1 align-middle" />
          </p>
        </div>

        <div className="fixed bottom-4 left-0 right-0 text-center text-xs opacity-40">
          <p className="tracking-wider">[ REFRESH FOR NEW TRANSMISSION ]</p>
          <p className="mt-1 text-green-700">SOURCE: CLASSIFIED DATABASE // WIKIPEDIA ARCHIVE</p>
        </div>

        <div className="fixed top-4 right-4 text-xs opacity-30 text-right">
          <p>STATUS: MONITORING</p>
          <p>SIGNAL: UNSTABLE</p>
        </div>
      </div>
    </div>
  );
}
