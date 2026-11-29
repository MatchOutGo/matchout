import { Link } from '@/i18n/routing';

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-gray-100">
        
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Regulamin wyszukiwarki Snow&Go</h1>
        <p className="text-sm text-gray-500 mb-8 border-b border-gray-100 pb-6">Ostatnia aktualizacja: 01 grudnia 2026</p>

        <div className="space-y-6 text-gray-700 leading-relaxed text-[15px]">
          
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 1. Postanowienia ogólne</h2>
            <p className="mb-2">1. Regulamin określa zasady korzystania z wyszukiwarki internetowej i aplikacji Snow&Go, dostępnych pod adresem <a href="https://www.snowandgo.pl" className="text-[#0066cc] hover:underline">www.snowandgo.pl</a> („Serwis”).</p>
            <p className="mb-2">2. Serwis prowadzi Jędrzej Lachowicz, osoba fizyczna, zamieszkały: („Operator”).</p>
            <p className="mb-2">3. Kontakt z Operatorem: e-mail <a href="mailto:contact@snowandgo.pl" className="text-[#0066cc] hover:underline">contact@snowandgo.pl</a>.</p>
            <p className="mb-2">4. Regulamin jest regulaminem w rozumieniu art. 8 ustawy z dnia 18 lipca 2002 r. o świadczeniu usług drogą elektroniczną. Opisuje też obowiązki Operatora wynikające z rozporządzenia (UE) 2022/2065 w sprawie jednolitego rynku usług cyfrowych („DSA”).</p>
            <p className="mb-2">5. Korzystanie z Serwisu jest bezpłatne. Serwis nie prowadzi systemu ocen ani opinii o Użytkownikach.</p>
            <p>6. Regulamin jest dostępny nieodpłatnie w Serwisie w formie, która pozwala go pobrać, utrwalić i wydrukować.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 2. Definicje</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Użytkownik</strong> – pełnoletnia osoba fizyczna, która korzysta z Serwisu.</li>
              <li><strong>Konto</strong> – indywidualny profil Użytkownika w Serwisie, chroniony hasłem [lub logowaniem przez zewnętrznego dostawcę].</li>
              <li><strong>Ogłoszenie</strong> – informacja zamieszczona przez Użytkownika o planowanym Wspólnym wyjeździe z wolnymi miejscami.</li>
              <li><strong>Organizator</strong> – Użytkownik, który zamieścił Ogłoszenie o Wspólnym wyjeździe z wolnymi miejscami.</li>
              <li><strong>Uczestnik</strong> – Użytkownik, który skorzystał z konkretnego Ogłoszenia i ustala z Organizatorem udział we Wspólnym wyjeździe.</li>
              <li><strong>Wspólny wyjazd</strong> – prywatny, kilkudniowy wyjazd narciarski, na który Organizator i Uczestnicy jadą wspólnie pojazdem, do którego kierowania wystarczy prawo jazdy kategorii B, i rozliczają koszty na zasadach z § 6 ust. 2.</li>
              <li><strong>Czat</strong> – funkcja Serwisu do wymiany wiadomości między Użytkownikami, uruchamiana z poziomu Ogłoszenia.</li>
              <li><strong>Treść nielegalna</strong> – informacja, która sama w sobie albo przez odniesienie do działania jest niezgodna z prawem Unii Europejskiej lub prawem polskim.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 3. Rola Operatora</h2>
            <p className="mb-2">1. Operator udostępnia Użytkownikom wyłącznie miejsce na publikację Ogłoszeń oraz narzędzia do nawiązania kontaktu (Czat). Jest usługodawcą świadczącym usługę hostingu w rozumieniu DSA.</p>
            <p className="mb-2">2. Operator nie jest: a) organizatorem, przewoźnikiem, pośrednikiem ani uczestnikiem Wspólnych wyjazdów; b) stroną żadnych ustaleń ani umów między Użytkownikami; c) organizatorem turystyki ani przedsiębiorcą ułatwiającym nabywanie powiązanych usług turystycznych; d) pośrednikiem w płatnościach.</p>
            <p className="mb-2">3. Operator nie uczestniczy w niczym, co dzieje się po nawiązaniu kontaktu między Użytkownikami. Dotyczy to w szczególności ustalania szczegółów wyjazdu, rozliczeń, przebiegu przejazdu i pobytu.</p>
            <p className="mb-2">4. Operator nie weryfikuje tożsamości Użytkowników, prawdziwości Ogłoszeń, uprawnień kierowców, stanu technicznego ani ubezpieczenia pojazdów, ani warunków noclegu. Nie gwarantuje też, że Wspólny wyjazd się odbędzie.</p>
            <p>5. Operator nie ma ogólnego obowiązku monitorowania treści zamieszczanych przez Użytkowników. Reaguje na zgłoszenia i na treści, o których uzyskał wiedzę, zgodnie z § 9–11.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 4. Usługi i wymagania techniczne</h2>
            <p className="mb-2">1. Za pośrednictwem Serwisu Operator świadczy następujące usługi: a) prowadzenie Konta; b) publikowanie, edycja i usuwanie Ogłoszeń; c) przeglądanie i wyszukiwanie Ogłoszeń, także bez Konta; d) Czat między Użytkownikami; e) powiadomienia e-mail [i push] o aktywności dotyczącej Konta i Ogłoszeń; f) formularz zgłaszania treści („Zgłoś”).</p>
            <p className="mb-2">2. Wymagania techniczne: urządzenie z dostępem do internetu, aktualna wersja przeglądarki (Chrome, Safari, Firefox lub Edge) z włączoną obsługą JavaScript i plików cookies niezbędnych do działania Serwisu oraz aktywny adres e-mail.</p>
            <p className="mb-2">3. Zakazane jest dostarczanie przez Użytkownika treści o charakterze bezprawnym.</p>
            <p>4. Z korzystaniem z usług świadczonych drogą elektroniczną wiążą się typowe zagrożenia internetowe, m.in. phishing, złośliwe oprogramowanie i próby wyłudzeń. Operator zaleca szczególną ostrożność przy przekazywaniu pieniędzy osobom poznanym w Serwisie (zob. § 7).</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 5. Konto</h2>
            <p className="mb-2">1. Konto może założyć wyłącznie osoba, która ukończyła 18 lat i ma pełną zdolność do czynności prawnych. Zakładając Konto, Użytkownik potwierdza spełnienie tych warunków.</p>
            <p className="mb-2">2. Umowa o świadczenie usług drogą elektroniczną zostaje zawarta na czas nieokreślony z chwilą założenia Konta, czyli akceptacji Regulaminu i potwierdzenia adresu e-mail.</p>
            <p className="mb-2">3. Użytkownik może mieć jedno Konto. Zobowiązuje się podawać prawdziwe dane, nie podszywać się pod inne osoby i nie udostępniać Konta osobom trzecim.</p>
            <p className="mb-2">4. Użytkownik odpowiada za zachowanie poufności hasła.</p>
            <p className="mb-2">5. Użytkownik może w każdej chwili, bez podania przyczyny i bez kosztów, usunąć Konto w ustawieniach. Usunięcie Konta oznacza rozwiązanie umowy.</p>
            <p>6. Operator może rozwiązać umowę z zachowaniem 14-dniowego okresu wypowiedzenia z ważnych przyczyn, w szczególności przy zakończeniu działalności Serwisu. Może też ją rozwiązać ze skutkiem natychmiastowym w przypadkach opisanych w § 9 ust. 4 lit. d.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 6. Zasady dotyczące treści Ogłoszeń</h2>
            <p className="mb-2">1. Ogłoszenie może dotyczyć wyłącznie Wspólnego wyjazdu pojazdem, do którego kierowania wymagane są uprawnienia kategorii B (samochód osobowy lub pojazd do 9 miejsc łącznie z kierowcą i dopuszczalnej masie całkowitej do 3,5 t).</p>
            <p className="mb-2">2. Koszty Wspólnego wyjazdu mogą być rozliczane w jeden z dwóch sposobów: a) składkowo, czyli przez podział rzeczywiście poniesionych kosztów między Organizatora i Uczestników; albo b) według kwoty określonej z góry przez Organizatora. Kwota ta obejmuje indywidualnie skalkulowane przez Organizatora koszty: transportu, paliwa, winiet, wynajmu noclegów, transferów na stoki, materiałów eksploatacyjnych pojazdów oraz amortyzacji pojazdów wykorzystywanych podczas wyjazdu.</p>
            <p className="mb-2">3. Zakazane są w szczególności Ogłoszenia: a) dotyczące zarobkowego przewozu osób taksówką lub pojazdem wymagającym uprawnień innych niż kategoria B oraz przejazdów z kierowcą wynajętym za wynagrodzeniem; b) przedsiębiorców oferujących komercyjnie wyjazdy, imprezy turystyczne, przewozy, noclegi lub inne usługi (biura podróży, organizacje turystyczne, obiekty noclegowe, kluby i szkoły narciarskie); c) zawierające treści nielegalne, wprowadzające w błąd, obraźliwe, dyskryminujące lub naruszające dobra osobiste albo prawa osób trzecich; d) zawierające dane osobowe osób trzecich bez ich zgody; e) reklamowe, spamowe lub odsyłające do zewnętrznych serwisów sprzedażowych; f) dotyczące wyjazdów fikcyjnych lub mające na celu wyłudzenie pieniędzy albo danych.</p>
            <p className="mb-2">4. Operator nie ma możliwości kontrolowania, jakie kwoty Użytkownicy faktycznie między sobą rozliczają. Operator usuwa Ogłoszenia naruszające ust. 1–4, gdy się o nich dowie, w szczególności po zgłoszeniu. Może wtedy zastosować inne środki opisane w § 9.</p>
            <p className="mb-2">5. W treści publicznej Ogłoszenia nie należy podawać numeru telefonu, adresu e-mail ani dokładnego adresu miejsca zbiórki. Te informacje Użytkownicy przekazują sobie na Czacie (zob. Polityka prywatności).</p>
            <p className="mb-2">6. Organizator odpowiada za treść Ogłoszenia i jego zgodność z prawem oraz za aktualizowanie liczby wolnych miejsc i usunięcie Ogłoszenia, gdy wyjazd się nie odbędzie.</p>
            <p>7. Publikując Ogłoszenie, Użytkownik udziela Operatorowi nieodpłatnej, niewyłącznej licencji na wyświetlanie jego treści w Serwisie, na czas jej publikacji, w zakresie niezbędnym do świadczenia usług.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 7. Kontakt i rozliczenia między Użytkownikami</h2>
            <p className="mb-2">1. Szczegóły Wspólnego wyjazdu, w tym dokładną trasę, miejsce zbiórki, podział kosztów i warunki rezygnacji, Użytkownicy ustalają samodzielnie na Czacie lub w inny wybrany przez siebie sposób.</p>
            <p className="mb-2">2. Wszelkie rozliczenia, w tym wpłaty i zwroty zaliczek, odbywają się bezpośrednio między Użytkownikami, poza Serwisem. Operator nie pośredniczy w płatnościach, nie przechowuje środków i nie odpowiada za rozliczenia ani za ich brak.</p>
            <p>3. Operator zaleca, aby przed przekazaniem pieniędzy, w szczególności zaliczki, sprawdzić drugą osobę, np. przez rozmowę telefoniczną lub wideo, ustalić zasady zwrotu przy rezygnacji i unikać przedpłat w pełnej wysokości.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 8. Bezpieczeństwo</h2>
            <p className="mb-2">1. Organizator odpowiada za posiadanie uprawnień do kierowania, za stan techniczny i ubezpieczenie pojazdu oraz za przestrzeganie przepisów ruchu drogowego i ewentualne mandaty. Uczestnik może poprosić organizatora o okazanie dokumentów.</p>
            <p className="mb-2">2. W wypadku kiedy uczestnik kieruje pojazdem organizatora, odpowiedzialność za przestrzeganie przepisów przechodzi na kierującego, w tym ewentualne mandaty, o ile organizator i uczestnik/uczestnicy nie ustalą między sobą solidarnej zasady pokrywania kosztów ewentualnych mandatów.</p>
            <p className="mb-2">3. W sytuacji zagrożenia życia lub zdrowia należy niezwłocznie zadzwonić pod numer alarmowy 112. Serwis nie jest służbą ratunkową.</p>
            <p>4. Niepokojące zachowania innych Użytkowników należy zgłaszać przyciskiem „Zgłoś” lub mailem na <a href="mailto:contact@snowandgo.pl" className="text-[#0066cc] hover:underline">contact@snowandgo.pl</a>.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 9. Moderacja</h2>
            <p className="mb-2">1. Operator moderuje treści w Serwisie, aby egzekwować Regulamin i usuwać Treści nielegalne. Moderację prowadzi Operator osobiście lub osoby działające w jego imieniu [oraz automatyczne filtry wychwytujące spam]. Decyzji o usunięciu treści lub blokadzie Konta nie podejmuje się wyłącznie automatycznie.</p>
            <p className="mb-2">2. Podstawą działań moderacyjnych są zgłoszenia Użytkowników i osób trzecich, sygnały od organów oraz własne ustalenia Operatora.</p>
            <p className="mb-2">3. W celu wyjaśnienia zgłoszenia Operator może zapoznać się z treścią Ogłoszenia, profilu oraz wiadomości na Czacie, których zgłoszenie dotyczy, zgodnie z Polityką prywatności.</p>
            <p className="mb-2">4. Operator może zastosować środki proporcjonalne do naruszenia: a) usunięcie lub zablokowanie dostępu do Ogłoszenia albo innej treści; b) ograniczenie widoczności Ogłoszenia; c) czasowe zawieszenie możliwości publikowania Ogłoszeń lub korzystania z Czatu; d) zablokowanie Konta i rozwiązanie umowy przy poważnych lub powtarzających się naruszeniach, w szczególności przy publikacji Ogłoszeń o zarobkowym przewozie, próbach wyłudzeń, groźbach lub nękaniu, niestawieniu się na wyjazd bez uprzedzenia albo zakładaniu kolejnych Kont po blokadzie.</p>
            <p className="mb-2">5. Uzasadnienie decyzji. Najpóźniej z chwilą zastosowania środka Operator informuje Użytkownika e-mailem o decyzji i jej uzasadnieniu (art. 17 DSA). Podaje przy tym: a) zastosowany środek, jego zakres i czas trwania; b) fakty i okoliczności, na których opiera się decyzja, w tym czy wynikała ze zgłoszenia; c) informację, czy przy podjęciu decyzji użyto środków automatycznych; d) wskazanie postanowienia Regulaminu lub przepisu prawa, które naruszono; e) dostępne środki odwoławcze (ust. 6 oraz § 14). Obowiązek uzasadnienia nie dotyczy treści stanowiących spam w dużej ilości oraz sytuacji, w których organ zakazał przekazania informacji.</p>
            <p>6. Użytkownik może się odwołać od decyzji mailem na <a href="mailto:contact@snowandgo.pl" className="text-[#0066cc] hover:underline">contact@snowandgo.pl</a> w terminie 6 miesięcy od jej otrzymania. Operator rozpatruje odwołanie w terminie 14 dni.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 10. Zgłaszanie treści nielegalnych</h2>
            <p className="mb-2">1. Każdy, także osoba bez Konta, może zgłosić treść, którą uważa za nielegalną lub sprzeczną z Regulaminem. Służy do tego przycisk „Zgłoś” przy Ogłoszeniu lub profilu albo e-mail na <a href="mailto:contact@snowandgo.pl" className="text-[#0066cc] hover:underline">contact@snowandgo.pl</a>.</p>
            <p className="mb-2">2. Zgłoszenie powinno zawierać (art. 16 DSA): a) uzasadnienie, dlaczego treść jest nielegalna lub narusza Regulamin; b) link (URL) do treści lub inne dane umożliwiające jej odnalezienie; c) imię i nazwisko lub nazwę oraz e-mail zgłaszającego. Nie dotyczy to zgłoszeń przestępstw przeciwko wolności seksualnej i obyczajności, w tym dotyczących wykorzystywania dzieci; d) oświadczenie, że zgłaszający działa w dobrej wierze, a informacje w zgłoszeniu są prawdziwe i kompletne.</p>
            <p className="mb-2">3. Operator niezwłocznie potwierdza otrzymanie zgłoszenia, jeśli podano e-mail. Rozpatruje je w sposób terminowy, staranny, niearbitralny i obiektywny, a o decyzji i możliwości odwołania informuje zgłaszającego.</p>
            <p>4. Wobec osób, które często składają oczywiście bezzasadne zgłoszenia, Operator może po uprzednim ostrzeżeniu czasowo wstrzymać rozpatrywanie ich zgłoszeń.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 11. Zagrożenie życia lub bezpieczeństwa</h2>
            <p className="mb-2">1. Jeśli Operator uzyska informację wskazującą, że popełniono, popełnia się lub prawdopodobnie zostanie popełnione przestępstwo zagrażające życiu lub bezpieczeństwu osoby, niezwłocznie zawiadamia organy ścigania i przekazuje im wszystkie dostępne informacje (art. 18 DSA).</p>
            <p>2. Może to obejmować dane Konta, treść Ogłoszeń i wiadomości z Czatu.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 12. Punkty kontaktowe</h2>
            <p className="mb-2">1. Pojedynczy punkt kontaktowy dla Użytkowników (art. 12 DSA): <a href="mailto:contact@snowandgo.pl" className="text-[#0066cc] hover:underline">contact@snowandgo.pl</a> oraz formularz „Zgłoś” w Serwisie. Komunikacja nie odbywa się wyłącznie przez narzędzia automatyczne.</p>
            <p className="mb-2">2. Pojedynczy punkt kontaktowy dla organów państw członkowskich, Komisji Europejskiej i Europejskiej Rady ds. Usług Cyfrowych (art. 11 DSA): [contact@snowandgo.pl / dsa@snowandgo.pl].</p>
            <p>3. Języki komunikacji: polski i angielski.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 13. Odpowiedzialność</h2>
            <p className="mb-2">1. Operator odpowiada za należyte świadczenie własnych usług, czyli działanie Serwisu zgodnie z Regulaminem, oraz za reakcję na zgłoszenia treści nielegalnych, o których uzyskał wiedzę, zgodnie z art. 6 DSA.</p>
            <p className="mb-2">2. Ponieważ Operator nie jest stroną ustaleń między Użytkownikami (§ 3), nie odpowiada w szczególności za: a) przebieg, odwołanie lub zmianę Wspólnego wyjazdu; b) zachowanie Użytkowników, w tym niestawienie się na wyjazd; c) stan techniczny pojazdu, uprawnienia kierowcy, wypadki i szkody powstałe w czasie wyjazdu; d) rozliczenia i zaliczki między Użytkownikami, w tym wysokość kwot ustalonych przez Organizatora; e) prawdziwość i treść Ogłoszeń, chyba że wiedząc o ich bezprawnym charakterze nie uniemożliwił niezwłocznie dostępu do nich. f) rozliczenia między uczestnikami i organizatorem ewentualnych mandatów dla kierowców.</p>
            <p className="mb-2">3. Operator dokłada starań, by Serwis działał nieprzerwanie, ale może czasowo ograniczyć dostęp z powodu prac technicznych, o ile to możliwe – z uprzedzeniem.</p>
            <p>4. Postanowienia Regulaminu nie wyłączają ani nie ograniczają odpowiedzialności, której zgodnie z bezwzględnie obowiązującymi przepisami nie można wyłączyć lub ograniczyć, w szczególności wobec konsumentów.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 14. Reklamacje</h2>
            <p className="mb-2">1. Reklamacje dotyczące działania Serwisu można składać mailem na <a href="mailto:contact@snowandgo.pl" className="text-[#0066cc] hover:underline">contact@snowandgo.pl</a>.</p>
            <p className="mb-2">2. Reklamacja powinna zawierać e-mail Konta, opis problemu oraz oczekiwany sposób jego rozwiązania.</p>
            <p className="mb-2">3. Operator rozpatruje reklamację w terminie 14 dni od jej otrzymania i odpowiada e-mailem.</p>
            <p>4. Jeżeli reklamacja nie zawiera danych niezbędnych do jej rozpatrzenia, Operator prosi o ich uzupełnienie. Termin z ust. 3 biegnie wtedy od otrzymania uzupełnienia.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 15. Zmiany Regulaminu</h2>
            <p className="mb-2">1. Operator może zmienić Regulamin z ważnych przyczyn, w szczególności przy zmianie przepisów, zmianie zakresu lub sposobu świadczenia usług (np. wprowadzeniu opłat lub systemu ocen) albo konieczności zapewnienia bezpieczeństwa Użytkowników.</p>
            <p className="mb-2">2. O zmianie Operator informuje Użytkowników mailem i komunikatem w Serwisie co najmniej 14 dni przed jej wejściem w życie. Wprowadzenie jakichkolwiek opłat wymaga odrębnej, wyraźnej zgody Użytkownika.</p>
            <p className="mb-2">3. Użytkownik, który nie akceptuje zmian, może przed ich wejściem w życie usunąć Konto. Dalsze korzystanie z Konta po tej dacie oznacza akceptację zmian.</p>
            <p>4. Do umów zawartych przed zmianą stosuje się nowy Regulamin od dnia jego wejścia w życie.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">§ 16. Postanowienia końcowe</h2>
            <p className="mb-2">1. Regulamin podlega prawu polskiemu. Wybór prawa nie pozbawia Użytkownika ochrony przyznanej mu przez bezwzględnie obowiązujące przepisy państwa jego zwykłego pobytu.</p>
            <p className="mb-2">2. Spory rozstrzyga sąd właściwy według przepisów Kodeksu postępowania cywilnego.</p>
            <p className="mb-2">3. Zasady przetwarzania danych osobowych określa <Link href="/privacy" className="text-[#0066cc] hover:underline font-medium">Polityka prywatności</Link>.</p>
            <p>4. Regulamin wchodzi w życie z dniem 01 grudnia 2026.</p>
          </section>

        </div>
      </div>
    </div>
  );
}