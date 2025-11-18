import { useState } from "react";
import { CalculatorLayout } from "@/components/CalculatorLayout";
import { ResultCard } from "@/components/ResultCard";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { materialTypes, materialData, type MaterialType, cuttingSpeedSchema } from "@shared/schema";
import { calculateCuttingSpeed } from "@/lib/calculations";
import { useToast } from "@/hooks/use-toast";
import { Calculator } from "lucide-react";
import { motion } from "framer-motion";

export default function CuttingSpeed() {
  const [material, setMaterial] = useState<MaterialType>("Medium Carbon Steel");
  const [toolDiameter, setToolDiameter] = useState<string>("");
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [results, setResults] = useState<any>(null);
  const { toast } = useToast();

  const calculate = () => {
    try {
      const diameter = parseFloat(toolDiameter);
      
      const validation = cuttingSpeedSchema.safeParse({
        material,
        toolDiameter: diameter,
        unit,
      });

      if (!validation.success) {
        const errors = validation.error.errors.map(e => e.message).join(", ");
        toast({
          title: "Validation Error",
          description: errors,
          variant: "destructive",
        });
        return;
      }

      const result = calculateCuttingSpeed(material, diameter, unit);

      setResults([
        { label: "Recommended RPM", value: result.rpm, unit: "rpm", highlight: true },
        { label: "Surface Speed", value: result.surfaceSpeed, unit: unit === "metric" ? "m/min" : "ft/min" },
        { label: "Material Hardness", value: result.materialHardness, unit: "" },
        { label: "Safe Speed Range", value: result.speedRange, unit: "" },
      ]);
    } catch (error) {
      toast({
        title: "Calculation Error",
        description: error instanceof Error ? error.message : "An error occurred during calculation",
        variant: "destructive",
      });
    }
  };

  return (
    <CalculatorLayout
      title="Cutting Speed Calculator"
      description="Calculate recommended spindle RPM and surface speed for different materials"
    >
      <Card className="p-6 mb-6">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="material">Material Type</Label>
            <Select value={material} onValueChange={(value) => setMaterial(value as MaterialType)}>
              <SelectTrigger data-testid="select-material">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {materialTypes.map((mat) => (
                  <SelectItem key={mat} value={mat}>
                    {mat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="diameter">Tool Diameter</Label>
            <div className="flex gap-2">
              <Input
                id="diameter"
                data-testid="input-diameter"
                type="number"
                placeholder="Enter diameter"
                value={toolDiameter}
                onChange={(e) => setToolDiameter(e.target.value)}
                className="flex-1"
              />
              <Select value={unit} onValueChange={(value: "metric" | "imperial") => setUnit(value)}>
                <SelectTrigger data-testid="select-unit" className="w-28">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="metric">mm</SelectItem>
                  <SelectItem value="imperial">inch</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            data-testid="button-calculate"
            onClick={calculate}
            className="w-full"
            size="lg"
            disabled={!toolDiameter}
          >
            <Calculator className="w-5 h-5 mr-2" />
            Calculate
          </Button>
        </div>
      </Card>

      {results && <ResultCard results={results} />}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        <Card className="p-6 bg-card/30">
          <h3 className="text-lg font-semibold mb-3">Material Information</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Selected Material:</span>
              <span className="font-medium">{material}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Hardness Range:</span>
              <span className="font-medium">{materialData[material].hardness}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Speed Range:</span>
              <span className="font-medium">{materialData[material].speedRange}</span>
            </div>
          </div>
        </Card>
      </motion.div>
    </CalculatorLayout>
  );
}
