import { useVisitCounter } from "../hooks/useVisitCounter";

export default function Footer() {
  const { count } = useVisitCounter();
  const year = new Date().getFullYear();

  return (
    <footer className="px-6 sm:px-10 py-8 border-t border-line">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted font-mono">
        <p>© {year} Simran Kaur Saggu. Built with React, Tailwind and Framer Motion</p>
        <p>
          visits on this device: <span className="text-cyan">{count}</span>
        </p>
      </div>
    </footer>
  );
}
