export default function TxPlanProDashboard() {
  return (
    <div className="h-dvh w-full bg-muted/30">
      <div className="mx-auto flex h-full max-w-[1200px] gap-4 p-4">
        {/* Sidebar */}
        <div className="hidden w-[240px] shrink-0 lg:block">
          <Sidebar />
        </div>

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <Header />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <ContactsCard />
            <ChatCard />
          </div>
        </div>
      </div>
    </div>
  );
}
