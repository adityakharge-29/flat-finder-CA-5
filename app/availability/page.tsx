
// TODO (Task 4c): this page must be rendered fresh on every request.

import dynamic from "next/dist/shared/lib/dynamic";

export dynamic = "force-dynamic";

export default function AvailabilityPage() {
  const checkedAt = new Date().toLocaleTimeString("en-IN");
  return (
    <div>
      <h1>Live availability</h1>
      <p>Checked at {checkedAt}. Refresh to check again.</p>
    </div>
  );
}
