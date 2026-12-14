/* ====== NIESPODZIANKI DLA ANI ======
   To jedyny plik, który zmieniasz. Każda niespodzianka to jedna linijka w nawiasach { }, zakończona przecinkiem.

     od:       od którego dnia ma być widoczna, zapis rok-miesiąc-dzień, np. "2027-03-19"
     tytul:    nagłówek
     tekst:    jedno albo dwa zdania pod nagłówkiem (może być pusty: "")
     przycisk: napis na przycisku
     link:     dokąd prowadzi przycisk, musi zaczynać się od https://

   Strona pokazuje zawsze najnowszą niespodziankę, której dzień już nadszedł. Starsze trafiają do listy „Wcześniejsze niespodzianki”.

   UWAGA: ten plik jest publiczny. Kto umie, ten podejrzy w nim także linijki z datą w przyszłości.
   Jeśli coś ma być prawdziwą niespodzianką, dopisz to dopiero tego dnia.
   Samą zapowiedź („Następna niespodzianka za 12 dni”) robi linijka z samą datą, bez reszty: { od:"2027-03-19" },

   Podgląd innego dnia: dopisz na końcu adresu strony ?dzien=2027-03-19                                              */

window.ZAPOWIEDZ = true;       // true: napis „Następna niespodzianka za … dni”, false: bez tego napisu
window.WCZESNIEJSZE = true;    // true: lista starszych niespodzianek pod spodem, false: bez listy

window.NIESPODZIANKI = [
  { od:"2026-12-01", tytul:"Tu tytuł pierwszej niespodzianki", tekst:"Tu jedno albo dwa zdania od Ciebie.", przycisk:"Posłuchaj", link:"https://open.spotify.com/" },
  { od:"2027-03-19" },
];
