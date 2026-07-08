import { WorldNav } from "@/components/worlds/WorldNav";

export default function WorldsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <WorldNav />
      {/* push content below the sticky WorldNav (38px) + MenuBar (48px) */}
      <div style={{ paddingTop: "38px" }}>{children}</div>
    </>
  );
}
