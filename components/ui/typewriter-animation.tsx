"use client";

import { useEffect, useRef } from "react";
import anime from "animejs/lib/anime.es.js";

interface TypewriterAnimationProps {
    words: string[];
    className?: string;
    speed?: number;
    pauseDuration?: number;
}

export const TypewriterAnimation = ({
    words,
    className = "",
    speed = 100,
    pauseDuration = 2000
}: TypewriterAnimationProps) => {
    const textRef = useRef<HTMLSpanElement>(null);
    const dotRef = useRef<HTMLSpanElement>(null);
    const currentWordIndex = useRef(0);
    const isTyping = useRef(false);

    useEffect(() => {
        if (!textRef.current || !dotRef.current) return;

        const typeWord = (word: string) => {
            if (!textRef.current) return;
            
            isTyping.current = true;
            textRef.current.textContent = "";
            
            // Animação de digitação
            let currentChar = 0;
            const typeInterval = setInterval(() => {
                if (!textRef.current) return;
                
                textRef.current.textContent = word.substring(0, currentChar + 1);
                currentChar++;
                
                if (currentChar >= word.length) {
                    clearInterval(typeInterval);
                    isTyping.current = false;
                    
                    // Pausa antes de apagar
                    setTimeout(() => {
                        eraseWord();
                    }, pauseDuration);
                }
            }, speed);
        };

        const eraseWord = () => {
            if (!textRef.current) return;
            
            const currentText = textRef.current.textContent || "";
            
            // Animação de apagar
            anime({
                targets: textRef.current,
                opacity: [1, 0],
                duration: 300,
                easing: "easeInOutQuad",
                complete: () => {
                    if (!textRef.current) return;
                    
                    textRef.current.textContent = "";
                    textRef.current.style.opacity = "1";
                    
                    // Próxima palavra
                    currentWordIndex.current = (currentWordIndex.current + 1) % words.length;
                    
                    setTimeout(() => {
                        typeWord(words[currentWordIndex.current]);
                    }, 300);
                }
            });
        };

        // Animação do ponto amarelo
        const animateDot = () => {
            if (!dotRef.current) return;
            
            anime({
                targets: dotRef.current,
                opacity: [1, 0.3, 1],
                duration: 1000,
                easing: "easeInOutSine",
                loop: true
            });
        };

        // Iniciar animações
        typeWord(words[0]);
        animateDot();

        return () => {
            // Cleanup
            anime.remove(textRef.current);
            anime.remove(dotRef.current);
        };
    }, [words, speed, pauseDuration]);

    return (
        <div className={`inline-flex items-center ${className}`}>
            <span 
                ref={textRef}
                className="font-bold"
            >
            </span>
            <span 
                ref={dotRef}
                className="text-yellow-400 font-bold ml-1"
                style={{
                    fontSize: "1.2em",
                    lineHeight: "1"
                }}
            >
                .
            </span>
        </div>
    );
};

export default TypewriterAnimation;