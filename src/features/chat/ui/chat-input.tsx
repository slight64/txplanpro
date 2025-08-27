import FileIcon from "@/shared/assets/icons/FileIcon";
import MicIcon from "@/shared/assets/icons/MicIcon";
import SendArrowIcon from "@/shared/assets/icons/SendArrowIcon";
import { Button } from "@/shared/ui/button";

export const ChatInput = () => {
  const handleSend = () => {
    console.log("Send message");
  };

  return (
    <div className="flex min-h-7 items-center justify-between self-stretch w-full rounded-lg">
      <div className="flex gap-1">
        <MicIcon />
        <FileIcon />
      </div>
      <Button
        className="inline-flex bg-btn items-center justify-center gap-3 px-3 py-2 rounded-[10px] shadow-button-shadow h-auto"
        onClick={handleSend}
      >
        <span className="w-fit font-button-text font-[number:var(--button-text-font-weight)] text-background-light text-[length:var(--button-text-font-size)] tracking-[var(--button-text-letter-spacing)] leading-[var(--button-text-line-height)] whitespace-nowrap [font-style:var(--button-text-font-style)]">
          Send
        </span>
        <SendArrowIcon className="h-6! w-6!" />
      </Button>
    </div>
  );
};
