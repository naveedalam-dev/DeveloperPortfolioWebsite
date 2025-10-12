import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const CYCLES_PER_LETTER = 2;
const SHUFFLE_TIME = 50;
const CHARS = "!@#$%^&*():{};|,.<>/?";

interface EncryptButtonProps {
  children: string;
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
}

const EncryptButton = ({ children, onClick, className, icon }: EncryptButtonProps) => {
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [text, setText] = useState(children);

  const scramble = () => {
    let pos = 0;

    intervalRef.current = setInterval(() => {
      const scrambled = children
        .split("")
        .map((char, index) => {
          if (pos / CYCLES_PER_LETTER > index) {
            return char;
          }

          const randomCharIndex = Math.floor(Math.random() * CHARS.length);
          const randomChar = CHARS[randomCharIndex];

          return randomChar;
        })
        .join("");

      setText(scrambled);
      pos++;

      if (pos >= children.length * CYCLES_PER_LETTER) {
        stopScramble();
      }
    }, SHUFFLE_TIME);
  };

  const stopScramble = () => {
    clearInterval(intervalRef.current || undefined);
    setText(children);
  };

  return (
    <motion.button
      initial="initial"
      whileHover="hover"
      whileTap={{
        scale: 0.975,
      }}
      onMouseEnter={scramble}
      onMouseLeave={stopScramble}
      onClick={onClick}
      className={cn(
        "group relative overflow-hidden rounded-md border-2 border-border bg-background px-8 h-11 font-medium transition-colors hover:border-primary/50",
        className
      )}
      style={{ contain: "layout style" }}
    >
      <motion.div
        variants={{
          initial: { scale: 1 },
          hover: { scale: 1.025 }
        }}
        className="contents"
      >
        <div className="relative z-10 flex items-center gap-2 justify-center">
          {icon}
          <span>{text}</span>
        </div>
      </motion.div>
      <motion.span
        variants={{
          hover: {
            y: ["-100%", "100%"],
            transition: {
              repeat: Infinity,
              repeatType: "mirror",
              duration: 1,
              ease: "linear",
            }
          }
        }}
        initial={{ y: "100%" }}
        className="absolute inset-0 z-0 scale-125 bg-gradient-to-t from-primary/0 from-40% via-primary/100 to-primary/0 to-60% opacity-0 transition-opacity duration-300 group-hover:opacity-20 pointer-events-none"
      />
    </motion.button>
  );
};

export default EncryptButton;
