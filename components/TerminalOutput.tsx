"use client";

import { useEffect, useRef } from "react";
import { CommandOutput } from "../types";

interface TerminalOutputProps {
  output: CommandOutput[];
}

const TerminalOutput: React.FC<TerminalOutputProps> = ({ output }) => {
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Add fade-in animation to new output lines
    if (outputRef.current) {
      const lastChild = outputRef.current.lastElementChild;
      if (lastChild) {
        lastChild.classList.remove("opacity-0", "translate-y-1");
      }
    }
  }, [output]);

  const renderOutput = (item: CommandOutput, index: number) => {
    const baseClasses =
      "opacity-0 translate-y-1 transition-all duration-300 ease-out";
    const delayStyle = { transitionDelay: `${index * 50}ms` };

    switch (item.type) {
      case "prompt":
        return (
          <div
            key={index}
            className={`flex items-start gap-2 ${baseClasses}`}
            style={delayStyle}
          >
            <div className="shrink-0 text-emerald-400">
              bishal@portfolio<span className="text-zinc-500">:</span>
              <span className="text-sky-400">~</span>
              <span className="text-zinc-500">$</span>
            </div>
            <pre className="whitespace-pre-wrap text-zinc-100 flex-1">
              {item.content}
            </pre>
          </div>
        );

      case "divider":
        return (
          <div
            key={index}
            className={`my-2 h-px w-full bg-zinc-800/80 ${baseClasses}`}
            style={delayStyle}
          />
        );

      case "output":
      case "error":
      default:
        return (
          <pre
            key={index}
            className={`whitespace-pre-wrap ${
              item.className || "text-zinc-300"
            } ${baseClasses}`}
            style={delayStyle}
            dangerouslySetInnerHTML={{ __html: item.content }}
          />
        );
    }
  };

  // Trigger animations after render
  useEffect(() => {
    const timer = setTimeout(() => {
      if (outputRef.current) {
        const elements = outputRef.current.querySelectorAll(".opacity-0");
        elements.forEach((el) => {
          el.classList.remove("opacity-0", "translate-y-1");
        });
      }
    }, 50);

    return () => clearTimeout(timer);
  }, [output]);

  return (
    <div ref={outputRef} className="space-y-1.5">
      {output.map(renderOutput)}
    </div>
  );
};

export default TerminalOutput;
