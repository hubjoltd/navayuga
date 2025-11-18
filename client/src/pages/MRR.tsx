import { useState } from "react";
import { CalculatorLayout } from "@/components/CalculatorLayout";
import { ResultCard } from "@/components/ResultCard";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mrrSchema } from "@shared/schema";
import { calculateMRR } from "@/lib/calculations";
import { useToast } from "@/hooks/use-toast";
import { Calculator } from "lucide-react";

export default function MRR() {
  const [depthOfCut, setDepthOfCut] = useState<string>("");
  const [widthOfCut, setWidthOfCut] = useState<string>("");
  const [feedRate, setFeedRate] = useState<string>("");
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [results, setResults] = useState<any>(null);
  const { toast } = useToast();

  const calculate = () => {
    try {
      const depth = parseFloat(depthOfCut);
      const width = parseFloat(widthOfCut);
      const feed = parseFloat(feedRate);

      const validation = mrrSchema.safeParse({
        depthOfCut: depth,
        widthOfCut: width,
        feedRate: feed,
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

      const result = calculateMRR(depth, width, feed, unit);

      setResults([
        { label: "Material Removal Rate", value: result.mrr, unit: result.mrrUnit, highlight: true },
        { label: "Depth of Cut", value: result.depthOfCut, unit: unit === "metric" ? "mm" : "inch" },
        { label: "Width of Cut", value: result.widthOfCut, unit: unit === "metric" ? "mm" : "inch" },
        { label: "Feed Rate", value: result.feedRate, unit: unit === "metric" ? "mm/min" : "in/min" },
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
      title="Material Removal Rate (MRR)"
      description="Calculate MRR and estimate machining time for your operations"
    >
      <Card className="p-6 mb-6">
        <div className="space-y-6">
          <div className="flex items-center justify-between mb-4">
            <Label>Unit System</Label>
            <Select value={unit} onValueChange={(value: "metric" | "imperial") => setUnit(value)}>
              <SelectTrigger data-testid="select-unit" className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="metric">Metric</SelectItem>
                <SelectItem value="imperial">Imperial</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="depth">Depth of Cut ({unit === "metric" ? "mm" : "inch"})</Label>
            <Input
              id="depth"
              data-testid="input-depth"
              type="number"
              step="0.1"
              placeholder="Enter depth"
              value={depthOfCut}
              onChange={(e) => setDepthOfCut(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="width">Width of Cut ({unit === "metric" ? "mm" : "inch"})</Label>
            <Input
              id="width"
              data-testid="input-width"
              type="number"
              step="0.1"
              placeholder="Enter width"
              value={widthOfCut}
              onChange={(e) => setWidthOfCut(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="feed">Feed Rate ({unit === "metric" ? "mm/min" : "in/min"})</Label>
            <Input
              id="feed"
              data-testid="input-feed"
              type="number"
              placeholder="Enter feed rate"
              value={feedRate}
              onChange={(e) => setFeedRate(e.target.value)}
            />
          </div>

          <Button
            data-testid="button-calculate"
            onClick={calculate}
            className="w-full"
            size="lg"
            disabled={!depthOfCut || !widthOfCut || !feedRate}
          >
            <Calculator className="w-5 h-5 mr-2" />
            Calculate
          </Button>
        </div>
      </Card>

      {results && <ResultCard results={results} />}

      <Card className="p-6 mt-6 bg-card/30">
        <h3 className="text-lg font-semibold mb-3">Understanding MRR</h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>Material Removal Rate (MRR) indicates how quickly material is being removed during machining.</p>
          <p className="mt-3 font-medium text-foreground">Higher MRR means:</p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Faster machining operations</li>
            <li>Increased productivity</li>
            <li>Higher tool wear</li>
            <li>More heat generation</li>
          </ul>
        </div>
      </Card>
    </CalculatorLayout>
  );
}
