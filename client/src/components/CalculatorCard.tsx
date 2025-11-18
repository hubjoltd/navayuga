import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

interface CalculatorCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  gradient?: string;
}

export function CalculatorCard({ title, description, icon: Icon, path, gradient = "from-primary/20 to-primary/5" }: CalculatorCardProps) {
  return (
    <Link href={path}>
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <Card 
          data-testid={`card-${title.toLowerCase().replace(/\s+/g, '-')}`}
          className={`p-6 cursor-pointer hover-elevate active-elevate-2 bg-gradient-to-br ${gradient} border-card-border`}
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-primary/10">
              <Icon className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-1">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          </div>
        </Card>
      </motion.div>
    </Link>
  );
}
