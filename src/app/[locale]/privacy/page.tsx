import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-8 transition-colors group">
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Wróć na stronę główną
      </Link>
      
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] border border-gray-100">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900 mb-2">Polityka Prywatności</h1>
        <p className="text-gray-500 mb-8 text-sm border-b border-gray-100 pb-6">Ostatnia aktualizacja: 01 grudnia 2026</p>

        <div className="space-y-6 text-gray-700 leading-relaxed text-[15px]">
          
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Administrator danych</h2>
            <p className="mb-2">Administratorem Twoich danych osobowych jest Jędrzej Lachowicz, („Administrator”), prowadzący wyszukiwarkę Snow&Go pod adresem <a href="https://www.snowandgo.pl" className="text-[#0066cc] hover:underline">www.snowandgo.pl</a> („Serwis”).</p>
            <p className="mb-2">We wszystkich sprawach dotyczących danych osobowych możesz pisać na <a href="mailto:contact@snowandgo.pl" className="text-[#0066cc] hover:underline">contact@snowandgo.pl</a>.</p>
            <p className="mb-2">Administrator nie wyznaczył inspektora ochrony danych, ponieważ nie ma takiego obowiązku.</p>
            <p>Pojęcia pisane wielką literą (np. Ogłoszenie, Organizator, Czat) mają znaczenie nadane im w Regulaminie.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Jakie dane przetwarzamy</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Dane Konta:</strong> adres e-mail, imię lub nazwa wyświetlana, hasło (przechowywane wyłącznie w formie zaszyfrowanej), zdjęcia profilowe, dane z logowania przez Google/Apple/Facebook: imię, e-mail, identyfikator konta (przechowywane wyłącznie w wersji zaszyfrowanej).</li>
              <li><strong>Treść Ogłoszeń:</strong> kierunek i miejscowość docelowa, termin, miasta wyjazdu, liczba miejsc, sposób rozliczenia i koszty, opis.</li>
              <li><strong>Wiadomości na Czacie</strong> oraz dane, które sam w nich przekażesz (np. numer telefonu, dokładne miejsce zbiórki).</li>
              <li><strong>Zgłoszenia i odwołania:</strong> treść zgłoszenia, dane zgłaszającego, decyzje moderacyjne.</li>
              <li><strong>Dane techniczne:</strong> adres IP, typ urządzenia i przeglądarki, logi serwera, data i godzina aktywności.</li>
              <li>Dane z plików cookies i podobnych technologii (pkt 10).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">3. W jakim celu i na jakiej podstawie</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Świadczenie usług Serwisu</strong> (prowadzenie Konta, publikacja Ogłoszeń, Czat, powiadomienia o nowych wiadomościach): art. 6 ust. 1 lit. b RODO, czyli wykonanie umowy.</li>
              <li><strong>Moderacja treści, rozpatrywanie zgłoszeń i odwołań</strong>, uzasadnianie decyzji (art. 16–17 DSA) oraz reklamacje: art. 6 ust. 1 lit. c RODO (obowiązek prawny) i lit. f RODO (prawnie uzasadniony interes, czyli egzekwowanie Regulaminu).</li>
              <li><strong>Zawiadamianie organów ścigania</strong> o podejrzeniu przestępstwa zagrażającego życiu lub bezpieczeństwu (art. 18 DSA) oraz odpowiadanie na żądania uprawnionych organów: art. 6 ust. 1 lit. c RODO.</li>
              <li><strong>Bezpieczeństwo Serwisu</strong> (zapobieganie nadużyciom, spamowi i wyłudzeniom, logi): art. 6 ust. 1 lit. f RODO.</li>
              <li><strong>Ustalenie, dochodzenie lub obrona roszczeń:</strong> art. 6 ust. 1 lit. f RODO.</li>
              <li><strong>Statystyki i analityka</strong> (np. Google Analytics) oraz <strong>marketing</strong> (np. piksel Meta): art. 6 ust. 1 lit. a RODO, wyłącznie po Twojej zgodzie wyrażonej w banerze cookies.</li>
              <li><strong>Powiadomienia push [i newsletter]:</strong> art. 6 ust. 1 lit. a RODO, czyli zgoda.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Co widzą inni użytkownicy</h2>
            <p className="mb-2">Publicznie, także dla osób bez Konta i wyszukiwarek internetowych, widoczne są:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>Twoje imię lub nazwa wyświetlana i zdjęcie profilowe;</li>
              <li>treść Twoich Ogłoszeń: kierunek, termin, miasta wyjazdu, liczba miejsc, koszty i opis;</li>
              <li>lista Twoich aktywnych Ogłoszeń w profilu.</li>
            </ul>
            <p className="mb-2">Nie są publicznie widoczne: Twój adres e-mail, numer telefonu, dokładna trasa ani dokładne miejsce zbiórki.</p>
            <p className="mb-2">Dokładne dane o trasie i bezpośredni kontakt do Organizatora są dostępne wyłącznie przez Czat z Organizatorem, uruchamiany z poziomu Ogłoszenia. To Ty decydujesz, czy i komu przekażesz na Czacie swój numer telefonu, dokładne miejsce zbiórki lub inne dane.</p>
            <p>Gdy przekażesz swoje dane innemu Użytkownikowi, np. numer telefonu, będzie on mógł się nimi posługiwać w celu zorganizowania wyjazdu. Administrator nie ma nad tym kontroli. Prosimy, nie umieszczaj danych kontaktowych w publicznym opisie Ogłoszenia.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Wiadomości na Czacie</h2>
            <p className="mb-2">Wiadomości na Czacie widzą tylko uczestnicy danej rozmowy.</p>
            <p className="mb-2">Administrator nie przegląda rutynowo wiadomości. Może zapoznać się z wiadomościami związanymi z konkretną sprawą wyłącznie:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>w celu rozpatrzenia zgłoszenia, odwołania lub reklamacji, która ich dotyczy;</li>
              <li>gdy jest to niezbędne do wykonania obowiązku z art. 18 DSA (zagrożenie życia lub bezpieczeństwa);</li>
              <li>na żądanie uprawnionego organu.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Komu przekazujemy dane</h2>
            <p className="mb-2">Dostawcom usług technicznych, którzy przetwarzają dane w imieniu Administratora na podstawie umów powierzenia:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>hosting i serwery: [np. Vercel Inc.];</li>
              <li>baza danych i uwierzytelnianie: [np. Supabase / Firebase (Google)];</li>
              <li>wysyłka e-maili: [np. Resend / SendGrid];</li>
              <li>powiadomienia push: [__];</li>
              <li>monitoring błędów: [np. Sentry].</li>
            </ul>
            <p className="mb-2">Dostawcom analityki i reklamy, wyłącznie po Twojej zgodzie: [Google Ireland Ltd. (Google Analytics)], [Meta Platforms Ireland Ltd. (piksel Meta)].</p>
            <p className="mb-2">Organom ścigania i innym uprawnionym organom, gdy wymaga tego prawo (pkt 3 ust. 3).</p>
            <p className="mb-2">Innym Użytkownikom – w zakresie opisanym w pkt 4.</p>
            <p>Administrator nie sprzedaje danych osobowych.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Przekazywanie danych poza EOG</h2>
            <p>Niektórzy dostawcy z pkt 6 mogą przetwarzać dane w USA lub innych państwach spoza Europejskiego Obszaru Gospodarczego. W takim przypadku podstawą przekazania jest decyzja Komisji Europejskiej w sprawie EU-US Data Privacy Framework (gdy dostawca jest certyfikowany) lub standardowe klauzule umowne zatwierdzone przez Komisję. Kopię zabezpieczeń możesz otrzymać, pisząc na <a href="mailto:contact@snowandgo.pl" className="text-[#0066cc] hover:underline">contact@snowandgo.pl</a>.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Jak długo przechowujemy dane</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Dane Konta:</strong> do czasu usunięcia Konta.</li>
              <li><strong>Ogłoszenia:</strong> do ich usunięcia przez Ciebie lub usunięcia Konta. Ogłoszenia, których termin minął, są [archiwizowane / usuwane po __ miesiącach].</li>
              <li><strong>Wiadomości na Czacie:</strong> do usunięcia Konta przez obu rozmówców, nie dłużej niż [12] miesięcy od zakończenia wyjazdu, którego dotyczą.</li>
              <li><strong>Zgłoszenia, decyzje moderacyjne i reklamacje:</strong> [3 lata] od ich rozpatrzenia, ze względu na możliwe roszczenia.</li>
              <li><strong>Dane zablokowanych Kont:</strong> e-mail i powód blokady przez [2 lata], aby zapobiec ponownej rejestracji.</li>
              <li><strong>Logi serwera:</strong> do [12] miesięcy.</li>
              <li><strong>Dane przetwarzane na podstawie zgody:</strong> do jej wycofania. Okresy ważności cookies opisano w banerze cookies.</li>
            </ul>
            <p className="mt-2">Dane mogą być przechowywane dłużej, jeśli wymaga tego prawo lub są potrzebne do ustalenia, dochodzenia albo obrony roszczeń – do upływu terminu przedawnienia.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Twoje prawa</h2>
            <p className="mb-2">Masz prawo do:</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>dostępu do swoich danych i otrzymania ich kopii;</li>
              <li>sprostowania danych;</li>
              <li>usunięcia danych („prawo do bycia zapomnianym”) – m.in. przez usunięcie Konta;</li>
              <li>ograniczenia przetwarzania;</li>
              <li>przenoszenia danych;</li>
              <li>sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie;</li>
              <li>wycofania zgody w dowolnym momencie, bez wpływu na zgodność z prawem przetwarzania przed jej wycofaniem. Zgodę na cookies wycofasz w ustawieniach cookies w stopce Serwisu.</li>
            </ul>
            <p className="mb-2">Aby skorzystać z praw, napisz na <a href="mailto:contact@snowandgo.pl" className="text-[#0066cc] hover:underline">contact@snowandgo.pl</a>. Odpowiemy w ciągu miesiąca.</p>
            <p>Masz prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa, <a href="https://www.uodo.gov.pl" target="_blank" rel="noopener noreferrer" className="text-[#0066cc] hover:underline">www.uodo.gov.pl</a>).</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">10. Pliki cookies</h2>
            <p className="mb-2">Serwis używa plików cookies i podobnych technologii (np. local storage):</p>
            <ul className="list-disc pl-5 space-y-1 mb-3">
              <li>niezbędnych – do logowania, bezpieczeństwa i zapamiętania Twoich wyborów w banerze. Nie wymagają zgody;</li>
              <li>analitycznych – do mierzenia ruchu i działania Serwisu (np. Google Analytics). Tylko za zgodą;</li>
              <li>marketingowych – do mierzenia skuteczności reklam (np. piksel Meta). Tylko za zgodą.</li>
            </ul>
            <p className="mb-2">Przy pierwszej wizycie wyświetlamy baner, w którym możesz zaakceptować, odrzucić lub wybrać kategorie cookies. Odrzucenie jest równie proste jak akceptacja. Swój wybór możesz zmienić w każdej chwili przez link „Ustawienia cookies” w stopce.</p>
            <p>Cookies możesz też usuwać i blokować w ustawieniach przeglądarki, ale może to utrudnić korzystanie z Serwisu.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">11. Dobrowolność podania danych i profilowanie</h2>
            <p className="mb-2">Podanie danych jest dobrowolne, ale bez adresu e-mail nie można założyć Konta ani publikować Ogłoszeń i korzystać z Czatu.</p>
            <p>Administrator nie podejmuje wobec Ciebie decyzji opartych wyłącznie na zautomatyzowanym przetwarzaniu, które wywołują skutki prawne lub podobnie istotnie na Ciebie wpływają. Decyzje o blokadzie Konta podejmuje człowiek.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">12. Bezpieczeństwo</h2>
            <p>Administrator stosuje środki techniczne i organizacyjne odpowiednie do ryzyka: szyfrowane połączenie (HTTPS), szyfrowanie haseł, kontrolę dostępu do bazy danych i kopie zapasowe.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">13. Zmiany Polityki prywatności</h2>
            <p>O istotnych zmianach poinformujemy mailem lub komunikatem w Serwisie. Aktualna wersja jest zawsze dostępna w Serwisie.</p>
          </section>

        </div>
      </div>
    </div>
  );
}