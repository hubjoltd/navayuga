import { Card } from "@/components/ui/card";
import { Copy, Check } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

interface ResultItem {
  label: string;
  value: string | number;
  unit?: string;
  highlight?: boolean;
}

interface ResultCardProps {
  results: ResultItem[];
}

export function ResultCard({ results }: ResultCardProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = (value: string | number, index: number) => {
    navigator.clipboard.writeText(String(value));
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      <Card className="p-6 bg-card/50 border-card-border backdrop-blur-sm">
        <h3 className="text-lg font-semibold mb-4 text-foreground">Results</h3>
        <div className="space-y-4">
          {results.map((result, index) => (
            <div
              key={index}
              data-testid={`result-${result.label.toLowerCase().replace(/\s+/g, '-')}`}
              className="flex items-center justify-between p-3 rounded-lg bg-background/50 hover-elevate"
            >
              <div className="flex-1">
                <p className="text-sm text-muted-foreground mb-1">{result.label}</p>
                <p className={`text-2xl font-mono font-bold ${result.highlight ? 'text-primary' : 'text-foreground'}`}>
                  {typeof result.value === 'number' ? result.value.toFixed(2) : result.value}
                  {result.unit && <span className="text-lg text-muted-foreground ml-2">{result.unit}</span>}
                </p>
              </div>
              <button
                onClick={() => copyToClipboard(result.value, index)}
                data-testid={`button-copy-${index}`}
                className="p-2 rounded-lg hover-elevate active-elevate-2"
              >
                {copiedIndex === index ? (
                  <Check className="w-5 h-5 text-primary" />
                ) : (
                  <Copy className="w-5 h-5 text-muted-foreground" />
                )}
              </button>
            </div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}
