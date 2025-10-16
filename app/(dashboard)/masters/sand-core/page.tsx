import { PageHeader } from "@/components/shared/page-header";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { Cuboid } from "lucide-react";

export default function SandCorePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Sand Core Rates"
        description="Manage sand core manufacturing rates"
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
            <Cuboid className="size-6" />
          </EmptyMedia>
          <EmptyTitle>No Sand Core Rates Yet</EmptyTitle>
          <EmptyDescription>
            Master data management coming in Phase 2
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
