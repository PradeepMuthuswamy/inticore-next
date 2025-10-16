import { PageHeader } from "@/components/shared/page-header";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { Zap } from "lucide-react";

export default function ShotBlastingPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Shot Blasting Rates"
        description="Manage shot blasting process rates"
        actions={[
          {
            label: "Add New Rate",
            disabled: true
          }
        ]}
      />

      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Zap className="size-6" />
          </EmptyMedia>
          <EmptyTitle>No Shot Blasting Rates Yet</EmptyTitle>
          <EmptyDescription>
            Master data management coming in Phase 2
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
