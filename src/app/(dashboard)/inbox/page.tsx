import { AppShell } from "@/components/shell/AppShell";
import { InboxPriorityBoard } from "@/components/inbox/InboxPriorityBoard";

export default function InboxPage() {
  return (
    <AppShell showAuditRail={true}>
      <InboxPriorityBoard />
    </AppShell>
  );
}
