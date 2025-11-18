import { CalculatorLayout } from "@/components/CalculatorLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Info, Shield, Zap, FileText } from "lucide-react";
import { Link } from "wouter";

export default function More() {
  return (
    <CalculatorLayout
      title="More Information"
      description="About Navayuga Toolings Calculator App"
    >
      <div className="space-y-4">
        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-primary/10">
              <Info className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">About This App</h3>
              <p className="text-sm text-muted-foreground">
                Navayuga Toolings Calculator is a professional offline tool engineering application
                designed for machinists, engineers, and manufacturing professionals. All calculations
                are performed locally on your device with no data collection or internet requirement.
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-chart-2/10">
              <Zap className="w-6 h-6 text-chart-2" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Features</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Cutting Speed Calculator with material database</li>
                <li>• Feed Rate Calculator for optimal machining</li>
                <li>• Tool Diameter vs RPM Calculator</li>
                <li>• Material Removal Rate (MRR) Calculator</li>
                <li>• Comprehensive Drill & Tap Size Charts</li>
                <li>• Hardness Scale Converter</li>
              </ul>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-chart-3/10">
              <Shield className="w-6 h-6 text-chart-3" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Privacy & Security</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• No user registration required</li>
                <li>• No data collection or tracking</li>
                <li>• Works completely offline</li>
                <li>• All calculations performed locally</li>
                <li>• No internet connection needed</li>
              </ul>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-chart-4/10">
              <Settings className="w-6 h-6 text-chart-4" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Technical Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Version:</span>
                  <span className="font-medium">1.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Updated:</span>
                  <span className="font-medium">November 2025</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Platform:</span>
                  <span className="font-medium">Web Application</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-chart-1/10">
              <FileText className="w-6 h-6 text-chart-1" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">Legal</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Read our privacy policy to understand how we handle your data.
              </p>
              <Link href="/privacy" data-testid="link-privacy-policy">
                <Button variant="outline" size="sm" className="w-full">
                  <FileText className="w-4 h-4 mr-2" />
                  View Privacy Policy
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-card/30">
          <p className="text-center text-sm text-muted-foreground">
            Built with precision for manufacturing professionals
          </p>
          <p className="text-center text-xs text-muted-foreground mt-2">
            © 2025 Navayuga Toolings. All rights reserved.
          </p>
        </Card>
      </div>
    </CalculatorLayout>
  );
}
