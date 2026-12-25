import SupportKoriWidget from "@/components/tools/support-kori-widget";
import { DomainProvider } from "@/components/shared/domain-context";

export default function ToolsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DomainProvider isToolifySubdomain={true}>
      {children}
      <SupportKoriWidget />
    </DomainProvider>
  );
}
