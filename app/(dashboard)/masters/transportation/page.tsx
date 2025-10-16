import { PageHeader } from "@/components/shared/page-header";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { Truck } from "lucide-react";

export default function TransportationPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Transportation Rates"
        description="Manage transportation rates by distance and weight"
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
            <Truck className="size-6" />
          </EmptyMedia>
          <EmptyTitle>No Transportation Rates Yet</EmptyTitle>
          <EmptyDescription>
            Master data management coming in Phase 2
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
