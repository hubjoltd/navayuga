import { useState } from "react";
import { CalculatorLayout } from "@/components/CalculatorLayout";
import { ResultCard } from "@/components/ResultCard";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { materialTypes, type MaterialType, feedRateSchema } from "@shared/schema";
import { calculateFeedRate } from "@/lib/calculations";
import { useToast } from "@/hooks/use-toast";
import { Calculator } from "lucide-react";

export default function FeedRate() {
  const [rpm, setRpm] = useState<string>("");
  const [chipLoad, setChipLoad] = useState<string>("");
  const [flutes, setFlutes] = useState<string>("2");
  const [material, setMaterial] = useState<MaterialType>("Medium Carbon Steel");
  const [results, setResults] = useState<any>(null);
  const { toast } = useToast();

  const calculate = () => {
    try {
      const rpmValue = parseFloat(rpm);
      const chipLoadValue = parseFloat(chipLoad);
      const flutesValue = parseInt(flutes);

      const validation = feedRateSchema.safeParse({
        rpm: rpmValue,
        chipLoad: chipLoadValue,
        flutes: flutesValue,
        material,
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

      const result = calculateFeedRate(rpmValue, chipLoadValue, flutesValue, material);

      setResults([
        { label: "Calculated Feed Rate", value: result.feedRate, unit: "mm/min", highlight: true },
        { label: "Optimal Feed Rate (90%)", value: result.optimalFeedRate, unit: "mm/min" },
        { label: "Safe Feed Rate (80%)", value: result.safeFeedRate, unit: "mm/min" },
        { label: "Chip Load per Tooth", value: result.chipLoadPerTooth, unit: "mm" },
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
      title="Feed Rate Calculator"
      description="Calculate optimal feed rates for your machining operations"
    >
      <Card className="p-6 mb-6">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="rpm">Spindle RPM</Label>
            <Input
              id="rpm"
              data-testid="input-rpm"
              type="number"
              placeholder="Enter RPM"
              value={rpm}
              onChange={(e) => setRpm(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="chipLoad">Chip Load (mm per tooth)</Label>
            <Input
              id="chipLoad"
              data-testid="input-chip-load"
              type="number"
              step="0.01"
              placeholder="Enter chip load"
              value={chipLoad}
              onChange={(e) => setChipLoad(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">Typical range: 0.05-0.15 mm for steel</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="flutes">Number of Flutes</Label>
            <Select value={flutes} onValueChange={setFlutes}>
              <SelectTrigger data-testid="select-flutes">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">1 Flute</SelectItem>
                <SelectItem value="2">2 Flutes</SelectItem>
                <SelectItem value="3">3 Flutes</SelectItem>
                <SelectItem value="4">4 Flutes</SelectItem>
                <SelectItem value="6">6 Flutes</SelectItem>
                <SelectItem value="8">8 Flutes</SelectItem>
              </SelectContent>
            </Select>
          </div>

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

          <Button
            data-testid="button-calculate"
            onClick={calculate}
            className="w-full"
            size="lg"
            disabled={!rpm || !chipLoad || !flutes}
          >
            <Calculator className="w-5 h-5 mr-2" />
            Calculate
          </Button>
        </div>
      </Card>

      {results && <ResultCard results={results} />}
    </CalculatorLayout>
  );
}
