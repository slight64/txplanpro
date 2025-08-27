import { Card, CardContent } from "@/shared/ui/card";
import { Button } from "@/shared/ui/button";
import PlusIcon from "@/shared/assets/icons/PlusIcon";
import PatientIcon from "@/shared/assets/icons/PatientIcon";

export function Header() {
  return (
    <Card className="flex flex-col items-center gap-4 px-4 py-2 w-full bg-background-dark rounded-2xl overflow-hidden shadow-button-shadow">
      <CardContent className="inline-flex flex-col items-center gap-2">
        <div className="inline-flex flex-col items-start gap-2.5">
          <h2 className="w-fit  font-h1-text font-[number:var(--h1-text-font-weight)] text-text-black text-[length:var(--h1-text-font-size)] tracking-[var(--h1-text-letter-spacing)] leading-[var(--h1-text-line-height)] whitespace-nowrap [font-style:var(--h1-text-font-style)]">
            Welcome to TxPlanPro
          </h2>
        </div>
        <div className="inline-flex flex-col items-center">
          <div className="inline-flex flex-col items-start gap-2.5">
            <p className="self-stretch  font-body-text font-[number:var(--body-text-font-weight)] text-text-black text-[length:var(--body-text-font-size)] tracking-[var(--body-text-letter-spacing)] leading-[var(--body-text-line-height)] [font-style:var(--body-text-font-style)]">
              Upload Your clinic specific photos and information to be used in
              Your treatment plans templates
            </p>
          </div>
        </div>
      </CardContent>
      <div className="inline-flex items-start gap-4">
        <Button className="flex w-[198px] items-center justify-center gap-3 px-3 py-2 bg-[#774be5] rounded-[10px] shadow-button-shadow h-auto hover:[background:var(--background-btn-active)]">
          <span className="w-fit text-background-light overflow-hidden">
            Create new plan
          </span>
          <PlusIcon className="!w-6 !h-6" />
        </Button>
        <Button className="flex w-[198px] bg-[#c2c0c0] items-center justify-center gap-3 px-3 py-2 rounded-[10px] shadow-button-shadow h-auto hover:[background:var(--background-btn-active)]">
          <span className="w-fit text-background-light overflow-hidden">
            Create new DSD{" "}
          </span>
          <PatientIcon className="!w-6 !h-6" />
        </Button>
      </div>
    </Card>
  );
}
