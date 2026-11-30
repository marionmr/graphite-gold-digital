import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/demo/aurelia")({
  head: () => pageHead("AURELIA – demo | DIGITAL FLOW", "Website demonstrativ AURELIA realizat de DIGITAL FLOW."),
  component: Demo,
});

function Demo() {
  return (
    <div className="grid min-h-dvh place-items-center bg-background p-8 text-center font-sans text-foreground">
      <div>
        <h1 className="text-3xl font-bold">AURELIA</h1>
        <p className="mt-3 text-muted-foreground">Demo-ul complet este încă în lucru.</p>
        <Link to="/portofoliu" className="mt-6 inline-block text-primary underline">← Înapoi la DIGITAL FLOW</Link>
      </div>
    </div>
  );
}
