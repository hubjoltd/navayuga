import { useState } from "react";
import { CalculatorLayout } from "@/components/CalculatorLayout";
import { ResultCard } from "@/components/ResultCard";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toolDiameterRPMSchema } from "@shared/schema";
import { calculateToolRPM } from "@/lib/calculations";
import { useToast } from "@/hooks/use-toast";
import { Calculator } from "lucide-react";

export default function ToolRPM() {
  const [toolDiameter, setToolDiameter] = useState<string>("");
  const [cuttingSpeed, setCuttingSpeed] = useState<string>("");
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [results, setResults] = useState<any>(null);
  const { toast } = useToast();

  const calculate = () => {
    try {
      const diameter = parseFloat(toolDiameter);
      const speed = parseFloat(cuttingSpeed);

      const validation = toolDiameterRPMSchema.safeParse({
        toolDiameter: diameter,
        cuttingSpeed: speed,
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

      const result = calculateToolRPM(diameter, speed, unit);

      setResults([
        { label: "Calculated RPM", value: result.rpm, unit: "rpm", highlight: true },
        { label: "Minimum Safe RPM", value: result.minSafeRpm, unit: "rpm" },
        { label: "Maximum Safe RPM", value: result.maxSafeRpm, unit: "rpm" },
        { label: "Tool Diameter", value: result.toolDiameter, unit: unit === "metric" ? "mm" : "inch" },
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
      title="Tool Diameter vs RPM"
      description="Calculate accurate spindle RPM for CNC, VMC, and drilling operations"
    >
      <Card className="p-6 mb-6">
        <div className="space-y-6">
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

          <div className="space-y-2">
            <Label htmlFor="speed">Cutting Speed</Label>
            <div className="flex gap-2">
              <Input
                id="speed"
                data-testid="input-speed"
                type="number"
                placeholder="Enter cutting speed"
                value={cuttingSpeed}
                onChange={(e) => setCuttingSpeed(e.target.value)}
                className="flex-1"
              />
              <div className="w-28 flex items-center justify-center text-sm text-muted-foreground">
                {unit === "metric" ? "m/min" : "ft/min"}
              </div>
            </div>
          </div>

          <Button
            data-testid="button-calculate"
            onClick={calculate}
            className="w-full"
            size="lg"
            disabled={!toolDiameter || !cuttingSpeed}
          >
            <Calculator className="w-5 h-5 mr-2" />
            Calculate
          </Button>
        </div>
      </Card>

      {results && <ResultCard results={results} />}

      <Card className="p-6 mt-6 bg-card/30">
        <h3 className="text-lg font-semibold mb-3">Formula</h3>
        <div className="space-y-2 text-sm font-mono">
          <p className="text-muted-foreground">Metric (mm):</p>
          <p className="text-primary">RPM = (Cutting Speed × 1000) ÷ (π × Diameter)</p>
          <p className="text-muted-foreground mt-4">Imperial (inch):</p>
          <p className="text-primary">RPM = (Cutting Speed × 12) ÷ (π × Diameter)</p>
        </div>
      </Card>
    </CalculatorLayout>
  );
}
