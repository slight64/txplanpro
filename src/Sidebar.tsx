import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { Separator } from "@/shared/ui/separator";
import { Input } from "@/shared/ui/input";
import {
  LayoutDashboard,
  FileText,
  CheckSquare,
  Rocket,
  Users,
  Settings,
  HelpCircle,
  Plus,
  Search,
} from "lucide-react";

const NavItem = ({
  icon: Icon,
  label,
  active = false,
}: {
  icon: any;
  label: string;
  active?: boolean;
}) => (
  <button
    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition
      ${
        active
          ? "bg-muted text-foreground font-medium"
          : "text-muted-foreground hover:bg-muted/60"
      }`}
  >
    <Icon className="h-4 w-4" />
    <span>{label}</span>
  </button>
);

export function Sidebar() {
  return (
    <div className="flex h-full flex-col border-r bg-background/50">
      <div className="flex items-center gap-2 px-4 py-4">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary font-bold">
          Tx
        </div>
        <div>
          <div className="text-base font-semibold leading-tight">TxPlanPro</div>
          <div className="text-[11px] text-muted-foreground -mt-0.5">
            Dashboard
          </div>
        </div>
      </div>
      <Separator />

      <ScrollArea className="flex-1 px-3 py-3">
        <div className="space-y-1">
          <NavItem icon={LayoutDashboard} label="Overview" />
          <NavItem icon={FileText} label="All plans (4)" />
          <NavItem icon={CheckSquare} label="To-do plans (2)" />
          <NavItem icon={Rocket} label="Ready to present (2)" />
        </div>

        <div className="mt-6 space-y-1">
          <div className="px-2 text-[11px] uppercase text-muted-foreground">
            Doctor
          </div>
          <div className="flex items-center gap-3 rounded-xl px-3 py-2">
            <Avatar className="h-8 w-8">
              <AvatarImage
                src="https://i.pravatar.cc/80?img=3"
                alt="Dr. John Doe"
              />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="text-sm">Dr. John Doe</div>
          </div>
        </div>

        <div className="mt-2 space-y-1">
          <NavItem icon={Plus} label="Create" active />
          <NavItem icon={Users} label="Patients" />
          <NavItem icon={Settings} label="Settings" />
          <NavItem icon={HelpCircle} label="Help & Support" />
        </div>
      </ScrollArea>

      <div className="px-3 pb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input className="pl-9" placeholder="Search" />
        </div>
      </div>
    </div>
  );
}
