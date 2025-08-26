import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/shared/ui/tooltip";
import { Card, CardDescription, CardHeader, CardTitle } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import { Plus } from "lucide-react";

export function Header() {
  return (
    <Card className="border-none bg-background/60 shadow-sm">
      <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle className="text-xl">Welcome to TxPlanPro</CardTitle>
          <CardDescription>
            Upload Your clinic specific photos and information to be used in
            Your treatment plans templates
          </CardDescription>
        </div>
        <div className="flex gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Create new plan
                </Button>
              </TooltipTrigger>
              <TooltipContent>Add a treatment plan</TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <Button variant="secondary">Create new DSD</Button>
        </div>
      </CardHeader>
    </Card>
  );
}
