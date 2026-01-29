import { useState, useEffect } from "react";

interface WikiArticle {
  title: string;
  extract: string;
  imageUrl: string | null;
}

export default function Home() {
  const [article, setArticle] = useState<WikiArticle | null>(null);
  const [displayedText, setDisplayedText] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [glitchActive, setGlitchActive] = useState(false);

  useEffect(() => {
    fetchRandomArticle();
  }, []);

  useEffect(() => {
    if (!article) return;
    
    let index = 0;
    const text = article.extract;
    setDisplayedText("");
    
    const interval = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
        
        if (Math.random() < 0.05) {
          setGlitchActive(true);
          setTimeout(() => setGlitchActive(false), 100);
        }
      } else {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [article]);

  async function fetchRandomArticle() {
    setIsLoading(true);
    try {
      const randomRes = await fetch(
        "https://en.wikipedia.org/api/rest_v1/page/random/summary"
      );
      const data = await randomRes.json();
      
      setArticle({
        title: data.title,
        extract: data.extract || "No description available...",
        imageUrl: data.thumbnail?.source || data.originalimage?.source || null,
      });
    } catch (error) {
      setArticle({
        title: "ERROR",
        extract: "Something went wrong... or did it?",
        imageUrl: null,
      });
    }
    setIsLoading(false);
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-green-500 font-mono text-xl animate-pulse">
          LOADING...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-green-500 font-mono overflow-hidden relative">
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
      
      <div className={`relative z-10 p-8 ${glitchActive ? 'translate-x-1' : ''}`}>
        <h1 
          className="text-4xl md:text-6xl mb-8 text-center tracking-widest"
          style={{ 
            textShadow: glitchActive 
              ? '2px 0 red, -2px 0 cyan' 
              : '0 0 10px rgba(0, 255, 0, 0.5)' 
          }}
          data-testid="text-title"
        >
          {article?.title}
        </h1>

        {article?.imageUrl && (
          <div className="flex justify-center mb-8">
            <div className="relative">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="max-w-md w-full grayscale contrast-125 brightness-75"
                style={{
                  filter: glitchActive 
                    ? 'grayscale(100%) contrast(150%) brightness(50%) hue-rotate(90deg)' 
                    : 'grayscale(100%) contrast(125%) brightness(75%)',
                  boxShadow: '0 0 30px rgba(0, 255, 0, 0.3)'
                }}
                data-testid="img-article"
              />
              <div className="absolute inset-0 bg-green-900 opacity-20 mix-blend-overlay" />
            </div>
          </div>
        )}

        <div 
          className="max-w-2xl mx-auto text-lg md:text-xl leading-relaxed"
          style={{ textShadow: '0 0 5px rgba(0, 255, 0, 0.3)' }}
        >
          <p data-testid="text-extract">
            {displayedText}
            <span className="animate-pulse">_</span>
          </p>
        </div>

        <div className="fixed bottom-4 left-0 right-0 text-center text-xs opacity-50">
          <p>REFRESH PAGE FOR NEW ENTRY</p>
          <p className="mt-1">SOURCE: WIKIPEDIA DATABASE</p>
        </div>
      </div>
    </div>
  );
}
