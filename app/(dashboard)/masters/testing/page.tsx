import { PageHeader } from "@/components/shared/page-header";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { ClipboardCheck } from "lucide-react";

export default function TestingPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Testing & Inspection Rates"
        description="Manage testing and inspection processes and rates"
        actions={[
          {
            label: "Add New Test",
            disabled: true
          }
        ]}
      />

      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <ClipboardCheck className="size-6" />
          </EmptyMedia>
          <EmptyTitle>No Testing Services Yet</EmptyTitle>
          <EmptyDescription>
            Master data management coming in Phase 2
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
