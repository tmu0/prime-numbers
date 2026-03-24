import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { motion } from "motion/react";
import { useMemo } from "react";

function sieveOfEratosthenes(max: number): Set<number> {
  const composite = new Array(max + 1).fill(false);
  composite[0] = true;
  composite[1] = true;
  for (let i = 2; i <= Math.sqrt(max); i++) {
    if (!composite[i]) {
      for (let j = i * i; j <= max; j += i) {
        composite[j] = true;
      }
    }
  }
  const primes = new Set<number>();
  for (let i = 2; i <= max; i++) {
    if (!composite[i]) primes.add(i);
  }
  return primes;
}

const PRIMES = sieveOfEratosthenes(100);
const NUMBERS = Array.from({ length: 100 }, (_, i) => i + 1);
const PRIME_COUNT = PRIMES.size;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.012,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.75 },
  visible: { opacity: 1, scale: 1 },
};

export default function App() {
  const primeList = useMemo(() => Array.from(PRIMES).sort((a, b) => a - b), []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="w-full border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">π</span>
              <h1 className="font-display text-4xl font-bold tracking-tight text-foreground">
                Prime Numbers
              </h1>
            </div>
            <p className="text-muted-foreground text-base leading-relaxed max-w-xl">
              A{" "}
              <span className="text-foreground font-medium">prime number</span>{" "}
              is a natural number greater than 1 that has no positive divisors
              other than <span className="text-prime font-semibold">1</span> and{" "}
              <span className="text-prime font-semibold">itself</span>. They are
              the fundamental building blocks of all integers.
            </p>
          </motion.div>
        </div>
      </header>

      {/* Stat Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="bg-card border-b border-border"
      >
        <div className="max-w-4xl mx-auto px-6 py-4 flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-display font-bold text-prime">
              {PRIME_COUNT}
            </span>
            <span className="text-muted-foreground text-sm">
              prime numbers between 1 – 100
            </span>
          </div>
          <Separator orientation="vertical" className="h-5 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-2xl font-display font-bold text-composite-foreground">
              {100 - PRIME_COUNT}
            </span>
            <span className="text-muted-foreground text-sm">
              composite / special numbers
            </span>
          </div>
          <Separator orientation="vertical" className="h-5 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-sm">Density:</span>
            <Badge
              variant="outline"
              className="text-prime border-prime/30 font-mono text-xs"
            >
              {((PRIME_COUNT / 100) * 100).toFixed(0)}%
            </Badge>
          </div>
        </div>
      </motion.div>

      {/* Main */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-6 py-10">
        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="flex items-center gap-6 mb-8"
          data-ocid="legend.panel"
        >
          <span className="text-muted-foreground text-xs uppercase tracking-widest font-semibold">
            Legend
          </span>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-prime flex items-center justify-center">
              <span className="text-prime-foreground text-xs font-bold">2</span>
            </div>
            <span className="text-foreground text-sm">Prime</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-composite flex items-center justify-center border border-border">
              <span className="text-composite-foreground text-xs font-medium">
                4
              </span>
            </div>
            <span className="text-muted-foreground text-sm">Composite / 1</span>
          </div>
        </motion.div>

        {/* Number Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-10 gap-2 sm:gap-2.5"
          data-ocid="numbers.table"
        >
          {NUMBERS.map((n) => {
            const isPrime = PRIMES.has(n);
            return (
              <motion.div
                key={n}
                variants={itemVariants}
                transition={{ duration: 0.25, ease: "easeOut" }}
                data-ocid={`numbers.item.${n}`}
                className={
                  isPrime
                    ? "aspect-square flex items-center justify-center rounded-md font-display font-bold text-sm sm:text-base text-prime-foreground bg-prime shadow-prime-sm cursor-default select-none transition-transform hover:scale-110 hover:shadow-prime"
                    : "aspect-square flex items-center justify-center rounded-md font-body text-xs sm:text-sm text-composite-foreground bg-composite border border-border cursor-default select-none opacity-60"
                }
              >
                {n}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Prime list */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.5 }}
          className="mt-12"
          aria-label="Prime number list"
        >
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">
            All {PRIME_COUNT} primes from 1 to 100
          </h2>
          <div className="flex flex-wrap gap-2" data-ocid="primelist.list">
            {primeList.map((p, i) => (
              <span
                key={p}
                data-ocid={`primelist.item.${i + 1}`}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-prime/10 border border-prime/30 text-prime font-display font-bold text-sm hover:bg-prime hover:text-prime-foreground transition-colors cursor-default"
              >
                {p}
              </span>
            ))}
          </div>
        </motion.section>

        {/* Fact card */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 0.5 }}
          className="mt-10 p-5 rounded-lg bg-card border border-border"
          data-ocid="facts.card"
        >
          <h3 className="font-display font-semibold text-foreground mb-2">
            Did you know?
          </h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            The{" "}
            <span className="text-prime font-medium">Prime Number Theorem</span>{" "}
            states that the number of primes up to a number <em>n</em> is
            approximately <em>n / ln(n)</em>. For <em>n = 100</em>, that
            estimate is ≈{" "}
            <span className="text-prime font-mono">
              {(100 / Math.log(100)).toFixed(1)}
            </span>
            , remarkably close to the actual count of{" "}
            <span className="text-prime font-mono">{PRIME_COUNT}</span>.
          </p>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="max-w-4xl mx-auto px-6 py-5 text-center text-muted-foreground text-xs">
          © {new Date().getFullYear()}. Built with ♥ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-prime hover:underline"
          >
            caffeine.ai
          </a>
        </div>
      </footer>
    </div>
  );
}
