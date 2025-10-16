import { PageHeader } from "@/components/shared/page-header";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
} from "@/components/ui/empty";
import { Cog } from "lucide-react";

export default function MachinesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Machine Rates Master"
        description="Manage machine types and hourly rates"
        actions={[
          {
            label: "Add New Machine",
            disabled: true
          }
        ]}
      />

      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Cog className="size-6" />
          </EmptyMedia>
          <EmptyTitle>No Machines Yet</EmptyTitle>
          <EmptyDescription>
            Master data management coming in Phase 2
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
