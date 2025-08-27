import { Card, CardContent } from "@/shared/ui/card";
import { ChatInput } from "@/features/chat/ui/chat-input";
import { CONTACT_INFO } from "@/shared/config";
import { Input } from "@/shared/ui/input";
import FacebookIcon from "@/shared/assets/icons/social/FacebookIcon";
import InstagramIcon from "@/shared/assets/icons/social/InstagramIcon";

export const HelpChat = () => {
  return (
    <Card className="py-6 px-3 self-stretch w-full bg-card-background-light rounded-2xl shadow-button-shadow flex">
      <CardContent className="flex items-start justify-between flex-1 grow">
        <section className="flex flex-col py-3 px-4 items-start gap-6 flex-1 grow">
          <h2 className="w-fit  text-x1-black text-[length:var(--m3-display-small-font-size)] tracking-[var(--m3-display-small-letter-spacing)] leading-[var(--m3-display-small-line-height)] [font-style:var(--m3-display-small-font-style)]">
            Contacts
          </h2>

          <div className="inline-flex flex-col items-start gap-1.5">
            <h3 className="w-fit font-[number:var(--m3-title-large-font-weight)] text-x1-black text-[length:var(--m3-title-large-font-size)] tracking-[var(--m3-title-large-letter-spacing)] leading-[var(--m3-title-large-line-height)] [font-style:var(--m3-title-large-font-style)]">
              Address
            </h3>
            <address className="w-fit font-[number:var(--m3-title-medium-font-weight)] text-x1-black not-italic">
              {CONTACT_INFO.address}
            </address>
          </div>

          <div className="inline-flex flex-col items-start gap-1.5">
            <div className="w-fit font-[number:var(--m3-title-medium-font-weight)] text-x1-black">
              Email: {CONTACT_INFO.email}
            </div>
            <div className="w-fit font-[number:var(--m3-title-medium-font-weight)] text-x1-black">
              Tel: {CONTACT_INFO.phone}
            </div>
          </div>

          <div className="inline-flex flex-col items-start gap-1.5">
            <h3 className="w-fit font-[number:var(--m3-title-medium-font-weight)] text-x1-black">
              Social Media
            </h3>
            <div className="inline-flex items-start gap-1.5">
              <InstagramIcon />
              <FacebookIcon />
            </div>
          </div>
        </section>

        <Card className="flex flex-col w-[500px] h-[324px] items-start justify-between px-3 py-4 bg-[#e8eef3] rounded-3xl overflow-hidden border border-solid border-[#774be5] backdrop-blur-[20px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(20px)_brightness(100%)] shadow-background-blur-40">
          <CardContent className="flex-wrap min-h-7 items-center justify-around gap-[8px_8px] px-2 py-0 self-stretch w-full rounded-lg flex p-0">
            <Input
              placeholder="Ask us anything..."
              className="flex flex-col h-5 items-start justify-center flex-1 grow rounded-xl border-0 bg-transparent p-0 text-primary font-18-regular font-[number:var(--18-regular-font-weight)] text-[length:var(--18-regular-font-size)] tracking-[var(--18-regular-letter-spacing)] leading-[var(--18-regular-line-height)] [font-style:var(--18-regular-font-style)] placeholder:text-muted focus-visible:ring-0"
            />
          </CardContent>
          <ChatInput />
        </Card>
      </CardContent>
    </Card>
  );
};
