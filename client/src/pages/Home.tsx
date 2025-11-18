import { CalculatorCard } from "@/components/CalculatorCard";
import { Gauge, Settings, Ruler, Box, ClipboardList, HardHat } from "lucide-react";
import { motion } from "framer-motion";

const calculators = [
  {
    title: "Cutting Speed",
    description: "Calculate spindle RPM and surface speed for different materials",
    icon: Gauge,
    path: "/cutting-speed",
    gradient: "from-primary/20 to-primary/5",
  },
  {
    title: "Feed Rate",
    description: "Determine optimal feed rates based on RPM, chip load, and flutes",
    icon: Settings,
    path: "/feed-rate",
    gradient: "from-chart-2/20 to-chart-2/5",
  },
  {
    title: "Tool Diameter & RPM",
    description: "Find accurate spindle RPM for CNC, VMC, and drilling machines",
    icon: Ruler,
    path: "/tool-rpm",
    gradient: "from-chart-3/20 to-chart-3/5",
  },
  {
    title: "Material Removal Rate",
    description: "Calculate MRR and estimate machining time accurately",
    icon: Box,
    path: "/mrr",
    gradient: "from-chart-4/20 to-chart-4/5",
  },
  {
    title: "Drill & Tap Chart",
    description: "Complete reference for metric and imperial drill sizes",
    icon: ClipboardList,
    path: "/drill-tap",
    gradient: "from-chart-5/20 to-chart-5/5",
  },
  {
    title: "Hardness Converter",
    description: "Convert between HRC, HRB, HB, HV, and tensile strength",
    icon: HardHat,
    path: "/hardness",
    gradient: "from-primary/20 to-chart-4/5",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen pb-24 pt-8">
      <div className="max-w-2xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="p-3 rounded-2xl bg-primary/10"
            >
              <Settings className="w-8 h-8 text-primary" />
            </motion.div>
            <h1 className="text-4xl font-bold">Navayuga Toolings</h1>
          </div>
          <p className="text-lg text-muted-foreground">
            Professional Tool Engineering Calculators
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Offline • No login required • Instant calculations
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {calculators.map((calc, index) => (
            <motion.div
              key={calc.path}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.3 }}
            >
              <CalculatorCard {...calc} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          className="mt-8 text-center text-sm text-muted-foreground"
        >
          <p>All calculations are performed locally on your device</p>
          <p className="mt-1">No data is collected or transmitted</p>
        </motion.div>
      </div>
    </div>
  );
}
