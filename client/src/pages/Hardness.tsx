import { useState } from "react";
import { CalculatorLayout } from "@/components/CalculatorLayout";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { hardnessSchema } from "@shared/schema";
import { convertHardness } from "@/lib/calculations";
import { useToast } from "@/hooks/use-toast";
import { Calculator } from "lucide-react";

type HardnessUnit = "HRC" | "HRB" | "HB" | "HV" | "MPa";

export default function Hardness() {
  const [value, setValue] = useState<string>("");
  const [fromUnit, setFromUnit] = useState<HardnessUnit>("HRC");
  const [results, setResults] = useState<Record<HardnessUnit, number> | null>(null);
  const { toast } = useToast();

  const convert = () => {
    try {
      const inputValue = parseFloat(value);

      const validation = hardnessSchema.safeParse({
        value: inputValue,
        fromUnit,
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

      const conversions = convertHardness(inputValue, fromUnit);
      setResults(conversions);
    } catch (error) {
      toast({
        title: "Conversion Error",
        description: error instanceof Error ? error.message : "An error occurred during conversion",
        variant: "destructive",
      });
    }
  };

  return (
    <CalculatorLayout
      title="Hardness Converter"
      description="Convert between different hardness scales and tensile strength"
    >
      <Card className="p-6 mb-6">
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="fromUnit">Convert From</Label>
            <Select value={fromUnit} onValueChange={(value: HardnessUnit) => setFromUnit(value)}>
              <SelectTrigger data-testid="select-from-unit">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="HRC">Rockwell C (HRC)</SelectItem>
                <SelectItem value="HRB">Rockwell B (HRB)</SelectItem>
                <SelectItem value="HB">Brinell (HB)</SelectItem>
                <SelectItem value="HV">Vickers (HV)</SelectItem>
                <SelectItem value="MPa">Tensile Strength (MPa)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="value">Hardness Value</Label>
            <Input
              id="value"
              data-testid="input-value"
              type="number"
              placeholder="Enter hardness value"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              {fromUnit === "HRC" && "Range: 20-70 HRC"}
              {fromUnit === "HRB" && "Range: 0-100 HRB"}
              {fromUnit === "HB" && "Range: 100-750 HB"}
              {fromUnit === "HV" && "Range: 100-1000 HV"}
              {fromUnit === "MPa" && "Range: 400-2500 MPa"}
            </p>
          </div>

          <Button
            data-testid="button-convert"
            onClick={convert}
            className="w-full"
            size="lg"
            disabled={!value}
          >
            <Calculator className="w-5 h-5 mr-2" />
            Convert
          </Button>
        </div>
      </Card>

      {results && (
        <Card className="p-6 bg-card/50 border-card-border backdrop-blur-sm">
          <h3 className="text-lg font-semibold mb-4">Converted Values</h3>
          <div className="space-y-4">
            {Object.entries(results).map(([unit, val]) => (
              <div
                key={unit}
                data-testid={`result-${unit.toLowerCase()}`}
                className="flex items-center justify-between p-4 rounded-lg bg-background/50 hover-elevate"
              >
                <div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {unit === "HRC" && "Rockwell C"}
                    {unit === "HRB" && "Rockwell B"}
                    {unit === "HB" && "Brinell"}
                    {unit === "HV" && "Vickers"}
                    {unit === "MPa" && "Tensile Strength"}
                  </p>
                  <p className={`text-2xl font-mono font-bold ${unit === fromUnit ? 'text-primary' : 'text-foreground'}`}>
                    {val.toFixed(1)} <span className="text-lg text-muted-foreground">{unit}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card className="p-6 mt-6 bg-card/30">
        <h3 className="text-lg font-semibold mb-3">Hardness Scales</h3>
        <div className="space-y-3 text-sm text-muted-foreground">
          <div>
            <p className="font-medium text-foreground">Rockwell C (HRC)</p>
            <p>Used for hardened steels, hard cast irons, and other hard materials</p>
          </div>
          <div>
            <p className="font-medium text-foreground">Rockwell B (HRB)</p>
            <p>Used for softer materials like aluminum alloys, soft steels, and brass</p>
          </div>
          <div>
            <p className="font-medium text-foreground">Brinell (HB)</p>
            <p>Universal scale for metals, commonly used in industry</p>
          </div>
          <div>
            <p className="font-medium text-foreground">Vickers (HV)</p>
            <p>Suitable for all materials and thin sections</p>
          </div>
          <p className="text-xs mt-4">Note: Conversions are approximate. For critical applications, verify with direct measurement.</p>
        </div>
      </Card>
    </CalculatorLayout>
  );
}
