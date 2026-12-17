import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
    title: "Polityka Prywatności",
    description: "Zasady przetwarzania danych osobowych i polityka plików cookies serwisu Automatyzuj.it.",
    path: "/polityka-prywatnosci",
});

export default function PrivacyPolicy() {
    return (
        <main>
            <section className="border-b border-line pt-32 pb-14 md:pt-40 md:pb-20">
                <div className="shell">
                    <Breadcrumbs items={[{ name: "Polityka prywatności", path: "/polityka-prywatnosci" }]} />
                    <h1 className="display display-lg mt-8 max-w-4xl">Polityka Prywatności i Cookies</h1>
                    <p className="lead mt-6">Ostatnia aktualizacja: grudzień 2026 r.</p>
                </div>
            </section>

            <section className="section">
                <div className="shell">
                    <div className="max-w-3xl">
                <div className="space-y-12 leading-relaxed text-ink-soft">

                    <div>
                        <h2 className="display display-md mb-4 text-ink">1. Administrator Danych Osobowych</h2>
                        <p>
                            Administratorem Twoich danych osobowych przekazywanych za pośrednictwem strony internetowej jest <strong className="font-semibold text-ink">Jakub Ławniczak (Niezależny Inżynier Oprogramowania)</strong>, działający pod marką <strong className="font-semibold text-ink">Automatyzuj.it</strong>.
                            W sprawach związanych z przetwarzaniem danych możesz kontaktować się pod adresem e-mail: <strong className="font-semibold text-ink">automatyzuj.it@gmail.com</strong>.
                        </p>
                    </div>

                    <div>
                        <h2 className="display display-md mb-4 text-ink">2. Jakie dane przetwarzam i w jakim celu?</h2>
                        <p className="mb-4">Twoje dane przetwarzam wyłącznie w niezbędnym zakresie, w następujących celach:</p>
                        <ul className="slash-list space-y-3">
                            <li><strong className="font-semibold text-ink">Obsługa zapytań (Formularz kontaktowy):</strong> Przetwarzam Twoje imię i nazwisko, adres e-mail, opcjonalnie numer telefonu oraz treść wiadomości, aby móc odpowiedzieć na Twoje zapytanie. Podstawą prawną jest podjęcie działań na żądanie osoby, której dane dotyczą, przed zawarciem umowy (art. 6 ust. 1 lit. b RODO).</li>
                            <li><strong className="font-semibold text-ink">Rezerwacja spotkań (Google Meet / Cal.com):</strong> Przetwarzam Twój adres e-mail w celu automatycznego wygenerowania linku do spotkania oraz wysłania zaproszenia.</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="display display-md mb-4 text-ink">3. Odbiorcy danych (Narzędzia zewnętrzne)</h2>
                        <p className="mb-4">W celu zapewnienia najwyższej jakości usług, Twoje dane mogą być powierzane sprawdzonym podmiotom trzecim (procesorom):</p>
                        <ul className="slash-list space-y-3">
                            <li><strong className="font-semibold text-ink">Vercel:</strong> dostawca hostingu strony oraz anonimowej analityki ruchu (Vercel Analytics, Speed Insights).</li>
                            <li><strong className="font-semibold text-ink">Resend:</strong> system do bezpiecznej obsługi wysyłki e-maili z formularza kontaktowego.</li>
                            <li><strong className="font-semibold text-ink">Cal.com / Google:</strong> narzędzia obsługujące kalendarz rezerwacji oraz generujące wideo-rozmowy.</li>
                            <li><strong className="font-semibold text-ink">Useme:</strong> w przypadku nawiązania współpracy, dane niezbędne do wystawienia faktury VAT oraz zawarcia umowy o dzieło przekazywane są do platformy rozliczeniowej Useme.</li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="display display-md mb-4 text-ink">4. Okres przechowywania danych</h2>
                        <p className="mb-4">Twoje dane przetwarzam tylko tak długo, jak to konieczne:</p>
                        <ul className="slash-list space-y-3">
                            <li><strong className="font-semibold text-ink">Zapytania z formularza:</strong> do czasu zakończenia komunikacji, a następnie w celach archiwalnych przez maksymalnie 1 rok.</li>
                            <li><strong className="font-semibold text-ink">Dane z rezerwacji (Cal.com):</strong> zgodnie z historią spotkań kalendarza.</li>
                            <li><strong className="font-semibold text-ink">Dokumentacja księgowa:</strong> w przypadku nawiązania współpracy, dane z faktur przechowywane są przez 5 lat od końca roku kalendarzowego, w którym upłynął termin płatności podatku (wymóg prawny).</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="display display-md mb-4 text-ink">5. Przekazywanie danych poza EOG</h2>
                        <p>
                            W związku z korzystaniem z nowoczesnych narzędzi technologicznych (takich jak usługi Google, system pocztowy Resend czy kalendarz Cal.com), Twoje dane mogą być przekazywane do serwerów zlokalizowanych poza Europejskim Obszarem Gospodarczym (głównie w USA). Dostawcy ci gwarantują odpowiedni poziom ochrony danych poprzez certyfikację w ramach programu <strong className="font-semibold text-ink">Data Privacy Framework</strong> lub stosowanie standardowych klauzul umownych zatwierdzonych przez Komisję Europejską.
                        </p>
                    </div>
                    <div>
                        <h2 className="display display-md mb-4 text-ink">6. Twoje prawa</h2>
                        <p className="mb-4">Zgodnie z przepisami RODO masz pełne prawo do:</p>
                        <ul className="slash-list space-y-3">
                            <li>dostępu do swoich danych oraz otrzymania ich kopii,</li>
                            <li>sprostowania (poprawiania) swoich danych,</li>
                            <li>usunięcia danych (prawo do bycia zapomnianym),</li>
                            <li>ograniczenia przetwarzania danych,</li>
                            <li>wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (PUODO).</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="display display-md mb-4 text-ink">7. Pliki Cookies (Ciasteczka)</h2>
                        <p>
                            Strona wykorzystuje pliki cookies w celu zapewnienia prawidłowego działania serwisu (ciasteczka niezbędne) oraz funkcjonowania osadzonego widżetu kalendarza Cal.com. Nie używam agresywnych skryptów śledzących, pikseli marketingowych czy narzędzi profilujących (jak Facebook Pixel).
                            Korzystając ze strony, zgadzasz się na użycie niezbędnych plików cookies.
                        </p>
                    </div>

                </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
