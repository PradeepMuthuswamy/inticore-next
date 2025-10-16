import { PageHeader } from "@/components/shared/page-header";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { Percent } from "lucide-react";

export default function OverheadPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Overhead Percentages"
        description="Manage overhead percentages for cost calculations"
        actions={[
          {
            label: "Add New Overhead",
            disabled: true
          }
        ]}
      />

      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Percent className="size-6" />
          </EmptyMedia>
          <EmptyTitle>No Overhead Rates Yet</EmptyTitle>
          <EmptyDescription>
            Master data management coming in Phase 2
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
