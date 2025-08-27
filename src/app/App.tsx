import { Header } from "@/widgets/header";
import { HelpChat } from "@/widgets/help-chat";
import { Sidebar } from "@/widgets/sidebar";

export default function TxPlanProDashboard() {
  return (
    <div className=" max-w-[1440px] min-h-[674px] ml-auto mr-auto flex items-start gap-4 pt-4 pb-8 px-8 bg-background-dark w-full">
      <Sidebar />

      <main className="flex-col items-start gap-4 flex-1 grow flex">
        <Header />
        <HelpChat />
      </main>
    </div>
  );
}
