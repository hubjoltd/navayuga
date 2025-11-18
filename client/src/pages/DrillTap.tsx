import { useState } from "react";
import { CalculatorLayout } from "@/components/CalculatorLayout";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { drillSizes } from "@shared/schema";
import { Search } from "lucide-react";

export default function DrillTap() {
  const [searchMetric, setSearchMetric] = useState("");
  const [searchImperial, setSearchImperial] = useState("");

  const filteredMetric = drillSizes.metric.filter(
    (item) =>
      item.size.toLowerCase().includes(searchMetric.toLowerCase()) ||
      item.tapDrill.toLowerCase().includes(searchMetric.toLowerCase())
  );

  const filteredImperial = drillSizes.imperial.filter(
    (item) =>
      item.size.toLowerCase().includes(searchImperial.toLowerCase()) ||
      item.tapDrill.toLowerCase().includes(searchImperial.toLowerCase())
  );

  return (
    <CalculatorLayout
      title="Drill & Tap Size Chart"
      description="Complete reference for metric and imperial drill and tap sizes"
    >
      <Tabs defaultValue="metric" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="metric" data-testid="tab-metric">Metric</TabsTrigger>
          <TabsTrigger value="imperial" data-testid="tab-imperial">Imperial</TabsTrigger>
        </TabsList>

        <TabsContent value="metric">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                data-testid="input-search-metric"
                placeholder="Search metric sizes..."
                value={searchMetric}
                onChange={(e) => setSearchMetric(e.target.value)}
                className="pl-10"
              />
            </div>

            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-semibold">Thread Size</th>
                      <th className="text-left p-4 font-semibold">Tap Drill Size</th>
                      <th className="text-left p-4 font-semibold">Decimal (mm)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMetric.map((item, index) => (
                      <tr
                        key={item.size}
                        data-testid={`row-metric-${index}`}
                        className="border-t border-border hover-elevate"
                      >
                        <td className="p-4 font-medium text-primary">{item.size}</td>
                        <td className="p-4">{item.tapDrill}</td>
                        <td className="p-4 font-mono text-muted-foreground">{item.decimal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="imperial">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                data-testid="input-search-imperial"
                placeholder="Search imperial sizes..."
                value={searchImperial}
                onChange={(e) => setSearchImperial(e.target.value)}
                className="pl-10"
              />
            </div>

            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-semibold">Thread Size</th>
                      <th className="text-left p-4 font-semibold">Tap Drill Size</th>
                      <th className="text-left p-4 font-semibold">Decimal (inch)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredImperial.map((item, index) => (
                      <tr
                        key={item.size}
                        data-testid={`row-imperial-${index}`}
                        className="border-t border-border hover-elevate"
                      >
                        <td className="p-4 font-medium text-primary">{item.size}</td>
                        <td className="p-4">{item.tapDrill}</td>
                        <td className="p-4 font-mono text-muted-foreground">{item.decimal.toFixed(4)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Card className="p-6 mt-6 bg-card/30">
        <h3 className="text-lg font-semibold mb-3">Usage Guide</h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p><span className="font-medium text-foreground">Thread Size:</span> The final thread designation (e.g., M6, 1/4-20)</p>
          <p><span className="font-medium text-foreground">Tap Drill:</span> The drill bit size needed before tapping</p>
          <p><span className="font-medium text-foreground">Tolerance:</span> These are standard 75% thread depths</p>
          <p className="mt-4 text-xs">Always verify drill sizes for critical applications and specific thread requirements.</p>
        </div>
      </Card>
    </CalculatorLayout>
  );
}
