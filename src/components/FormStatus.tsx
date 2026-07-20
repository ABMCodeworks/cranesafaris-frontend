export function FormStatus({ status }: { status: { type: "success" | "error"; message: string } | null }) {
  if (!status) return null;
  return <div className={`form-status ${status.type}`} role="status">{status.message}</div>;
}
