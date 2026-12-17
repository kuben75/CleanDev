import ProcessTimeline from "@/components/ui/ProcessTimeline";
import { steps } from "@/content/process";

export default function Process() {
    return (
        <section id="proces" className="section border-t border-line">
            <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-5">
                    <div className="lg:sticky lg:top-32">
                        <h2 className="display display-lg">Krok po kroku.</h2>
                        <p className="lead mt-6 max-w-md">
                            Proces jest przejrzysty, bezpieczny i legalny. Od pierwszej rozmowy do wdrożenia, wiesz
                            dokładnie, na jakim etapie jest Twój projekt.
                        </p>
                    </div>
                </div>

                <div className="lg:col-span-7">
                    <ProcessTimeline steps={steps} />
                </div>
            </div>
        </section>
    );
}
