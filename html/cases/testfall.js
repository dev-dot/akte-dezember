// Automatisch erzeugt aus faelle-quelle/testfall.mjs – nicht von Hand bearbeiten.
window.CASES = window.CASES || {};
window.CASES["testfall"] = {
 "id": "testfall",
 "title": "Der Hauptmann von Köpenick",
 "subtitle": "Testfall · Berlin, 16. Oktober 1906",
 "intro": "Ein Hauptmann marschiert mit Soldaten ins Rathaus von Köpenick, verhaftet den Bürgermeister und nimmt die Stadtkasse mit. Am Abend stellt sich heraus: Es gab gar keinen Befehl. Wer war der Mann in Uniform – und was wollte er wirklich? Tipp: Hebt euch alle Ergebnisse auf. Ihr werdet sie wieder brauchen.",
 "prologue": "Berlin, Herbst 1906. Das Kaiserreich ist stolz auf seine Armee. Wer eine Uniform trägt, dem gehorcht man – auf der Straße, im Amt, in der Eisenbahn. Ein Offizier muss nichts erklären. Er befiehlt.\n\nAm Vormittag des 16. Oktober geschieht in Köpenick, damals noch eine eigenständige Stadt vor den Toren Berlins, etwas Unerhörtes: Ein Hauptmann marschiert mit einer Gruppe Soldaten zum Rathaus, lässt die Ausgänge besetzen, erklärt den Bürgermeister für verhaftet und beschlagnahmt die Stadtkasse. Niemand fragt nach einem schriftlichen Befehl. Niemand wagt es.\n\nAm Abend ist der Hauptmann verschwunden, der Bürgermeister sitzt in Berlin auf der Wache – und dort weiß niemand etwas von einem Befehl. Ganz Berlin lacht, der Kaiser ist blamiert, und die Polizei steht unter Druck.\n\nIhr seid die Ermittler. Euch liegen fünf Akten vor. Lest genau: In jeder Akte steckt mehr, als auf den ersten Blick zu sehen ist – und manches, was ihr heute herausfindet, braucht ihr morgen wieder.",
 "cast": [
  {
   "name": "Der Hauptmann",
   "role": "Unbekannter Offizier, der das Rathaus besetzte. Seit dem Abend verschwunden.",
   "day": 1
  },
  {
   "name": "Georg Langerhans",
   "role": "Bürgermeister von Köpenick. Wurde verhaftet und nach Berlin gebracht.",
   "day": 1
  },
  {
   "name": "Die Soldaten",
   "role": "Zwei Trupps, unterwegs vom Hauptmann übernommen. Gehorchten ohne Rückfrage.",
   "day": 1
  },
  {
   "name": "Rathausdiener, Kassenverwalter, Wirtin",
   "role": "Zeugen im und am Rathaus (nachgestellt).",
   "day": 2
  },
  {
   "name": "Otto Pagel",
   "role": "Trödler in Berlin, handelt mit gebrauchten Uniformteilen (erfunden).",
   "day": 3
  }
 ],
 "days": [
  {
   "day": 1,
   "title": "Die Meldung",
   "story": "Der Bericht liegt noch warm auf eurem Schreibtisch. Das Polizeipräsidium hat ihn in aller Eile aufgesetzt, und so liest er sich auch: Uhrzeiten, Trupps, Abzüge – alles durcheinander.\n\nKlar ist nur so viel: Der Hauptmann hat die Soldaten nicht aus einer Kaserne geholt. Er hat sie unterwegs auf der Straße angehalten und unter sein Kommando gestellt, ganz so, wie es ein echter Offizier dürfte. Die Männer sind mit ihm im Zug nach Köpenick gefahren und haben getan, was er sagte.\n\nBevor ihr irgendwen befragt, wollt ihr wissen, mit wie vielen Männern der Unbekannte das Rathaus tatsächlich besetzt hat. Die Zahl wird in den Aussagen später immer wieder auftauchen – und nicht jede Aussage wird stimmen.",
   "evidence": {
    "kind": "document",
    "label": "Polizeibericht (nachgestellt)",
    "text": "KÖNIGLICHES POLIZEIPRÄSIDIUM BERLIN\nEilmeldung, 16. Oktober 1906, abends\n\nEin Offizier im Rang eines Hauptmanns stellte unterwegs zwei Trupps\nunter sein Kommando:\n– Trupp A: vier Grenadiere unter Führung eines Gefreiten\n– Trupp B: sechs Mann vom Schießplatz Plötzensee\n\nNoch auf der Fahrt wurde ein Mann aus Trupp B mit einer Meldung\nnach Berlin zurückgeschickt.\nDer Zug traf um 11.40 Uhr in Köpenick ein. Zwei Mann blieben als Posten\nan den Bahnhofsausgängen zurück und rückten erst am Abend wieder ein.\nDer Rest marschierte geschlossen zum Rathaus und besetzte es.\n\nUm 13.10 Uhr verließ der Hauptmann das Rathaus. Der Bürgermeister wurde\nunter Bewachung nach Berlin gebracht, die Stadtkasse (rund 4.000 Mark)\nbeschlagnahmt. Der Hauptmann ist verschwunden."
   },
   "task": {
    "type": "input",
    "question": "Wie viele Soldaten standen im Rathaus?",
    "placeholder": "Zahl",
    "hints": [
     "Der Gefreite zählt mit. Der Hauptmann selbst ist kein Soldat seiner Trupps.",
     "Zwei Abzüge: einer auf der Fahrt, zwei am Bahnhof.",
     "(4 + 1) + 6 − 1 − 2 = ?"
    ],
    "hasLetter": true,
    "lock": {
     "salt": "+9tCp2vIFy8wziOAOcwKhQ==",
     "iterations": 50000,
     "locks": [
      {
       "iv": "NMP0XKn0T/kZTpVd",
       "ct": "/iRRD9KuXkT53IHHFS7jerMttM7HfNVk2xj8wVRvZTDzZaM9NjpYHe8/BLwaDoEV1Nd2qTsdDbdqu0NFuX5gs/BF84RrGuti8fdpqigvEf7Zts1OAaz0PiToaZk+N8iFQ/xmSoK6ggV1qPILcDLMofg/eNJYUeZ1m418BDLZ7XIoFIshloRivbq6VvZ7ZH5/8T1dEOHZgCNogl+SYXe9bv2wUodZ7BKzNWKSdm4o1dY="
      },
      {
       "iv": "hd/fU9BCNa39ZWN8",
       "ct": "INGLG31I5Uz3ICAQ0I499S8pOVyaytjwadPb139X79MoVqX6P7Kb0GuwruQj+2w3zhbRaYTi+j9k8pCLBNlGLFqXFl+3JciPl7sAQ8lWBgd5NBkCSAHUC7nHybq8wTQtYDGFhR4ny/FCgnQy0eCMG1dAiFaY8UDh8d0DWxZravqtKyo7r6NvqgywQOEUL80IUOICK8lX/rY+PZM/71Bv5PRuyP8ghUAgX/NycdgTgdk="
      }
     ]
    }
   }
  },
  {
   "day": 2,
   "title": "Die Zeugen",
   "story": "Am nächsten Morgen fahrt ihr selbst nach Köpenick. Das Rathaus ist ein neuer Backsteinbau, stolz und ein wenig zu groß für die kleine Stadt. Im Treppenhaus stehen noch die Abdrücke von Stiefeln.\n\nDrei Menschen haben den Hauptmann aus der Nähe gesehen. Alle drei sind aufgeregt, alle drei erzählen gern – vielleicht ein bisschen zu gern. Einer von ihnen hat etwas zu verbergen, das nichts mit dem Hauptmann zu tun hat, aber eure Zeitleiste durcheinanderbringen würde.\n\nHaltet die Aussagen gegen den Polizeibericht von gestern. Und hört genau hin, was die Zeugen nebenbei erwähnen: Ein Detail über die Kleidung des Hauptmanns und eine Bemerkung darüber, was er im Rathaus gesucht hat, werden später noch wichtig.",
   "evidence": {
    "kind": "witnesses",
    "label": "Zeugenaussagen (nachgestellt)",
    "items": [
     {
      "name": "Der Rathausdiener",
      "text": "Kurz vor zwölf stürmten sie herein, alles ging sehr schnell. Mir fielen die Stiefel des Hauptmanns auf: ausgetreten, aber tadellos frisch besohlt. Saubere Handwerksarbeit, so etwas sieht man bei Offizieren selten."
     },
     {
      "name": "Der Kassenverwalter",
      "text": "Ich habe ihm die Kasse um halb elf vorgezählt, auf den Pfennig genau. Er hat mir eine ordentliche Quittung ausgestellt und ist dann gleich wieder hinaus."
     },
     {
      "name": "Die Wirtin vom Ratskeller",
      "text": "Gegen eins kam ein Soldat und holte Bier für die Mannschaft. Er erzählte, der Hauptmann laufe seit einer Stunde durchs Haus und suche ein Amt, das es hier gar nicht gebe."
     }
    ]
   },
   "task": {
    "type": "input",
    "question": "Eine Aussage kann nicht stimmen. Wer lügt?",
    "placeholder": "Wer?",
    "hints": [
     "Vergleicht die Uhrzeiten mit dem Polizeibericht von Tag 1.",
     "Wann kam der Zug in Köpenick an?",
     "Um halb elf war der Hauptmann noch gar nicht in Köpenick."
    ],
    "hasLetter": true,
    "lock": {
     "salt": "fqSWIcrKt43qQLGlRbVR9g==",
     "iterations": 50000,
     "locks": [
      {
       "iv": "hpbP9UbK2i/r5q7q",
       "ct": "/opitq6LKFcOLUHTLmvMPaHUf94BMpOkNfYawYAm55DWotOwtEIXirrNbu/DVCwmkuCkpSqMVirUkaGAKrw55KM8nkvwHKLq4WyxJFb83Fu2p5JEkY2oL7byWb18TYxnGHba4FW4qMeogOMNNQWEpvwpNwoPKOTegIng0+NpPy2jrj2DPrKV1iSfLCnWG6C1Vf00QbDvjClcAQFgTupj0o2xUpk6ZMltr5UBsHGpUoRUeAUGCOo2gsD3FgfljPq9vAT1ilm3wLc9Cl26bvCmng+Ukly6Wsex2wZTXABWZjlzdFNEpYvy6A8L6VTMI8aW4q2J0k5DeWtwTlpI+kbLQslM58BNRAeigBOGl5NZ4uu4cJ7tFzYZVhf43h25lZ8eCg=="
      },
      {
       "iv": "qMF+bvSxlWFNC65P",
       "ct": "ohUPz9B1R14nLf5NyyctxpgmIzUyGykcxLKQgFVfA0IIbO0im1ptZ5Z9nkwPhKO/CaqjYU6f/Gg4B7bT0qvGxo9aaW6w1+HnvPGgK9E6bK7VGo2i972V8pnEVprxRnCiZFviDHSIuKjZLXbvhwiJBwPPZcvIgIGjbNQUbn3TJYKG4gk7h1yQ3xSCR04SoaR39GAoIqiogTE4hozgKi3ohgaITfWLbzxGyWpFyrLwozLs+o/wm5dri124XPS5dGbo2ej/KzoyrA6Bv++6NLKb/otOV3qayZx4fq1eR5yccmZDvFBBRE+e3cLzo8KDC0/kWp4wPE4LcAnpX/W+2Pr46Oew4e4g38mBba8Kt4U7oIqiuPNfYQMYj4qMNFjb5prvYA=="
      },
      {
       "iv": "E8ibIn2SpE+wXsQ3",
       "ct": "SQdLc6nPdU1GhzzphXhczltOQzhekHOZI2YuI9Pzd5ULid3xeyZ9uhY54bxvIU1qktSplBT5FhZbLEaUVQgKqJ1bW1rrKD6eRhgbcO0YljeMUgVyoXx1iXXjeq9lPTFkJy4Gyqyw4unVll+b5RCo+lT21yFr3nTCYRq0I93WLWKFp7F5jDqfpW1Chtd9B5e+2IbmzFMOHPwe49mUvwkncr0cXivwN4YP2MbnNg8H8HoG/JiXBSzaNRsn9TmQCnhoTlWZEYJdYdV4sJJyF6VKNv1OkVJ1kcWmc875eHdVukMzuwUEyiAx6+8K87n8Qa3Sn++RfSXssrtH0JdD9QgLdT9witNit++ZyIHDNcZ1fNs6F2bKfwir5N8ZVfv3uxZgXg=="
      },
      {
       "iv": "3/rB9MEc4gztrYVa",
       "ct": "rVJ+CbKHP53xsMov9Dc2imYlZRSWGMjxiTi17UuNhR2rVOKEZZ8I0g32xhSryWrJUqEaIpgZsuaD1W8/zw7N6hcmKf2n7GXzSP8deiV49Iao82AcBJLWDuY6dr8JuAihkUUNJ+b9ToZ/9Pxyy1HLc+0aNsTgchxuMRk9LZF1xmkZ8xJUHJg01QJe79JNbMi/OReN7YyHGQ5jFscMlYFu486W7zHxYrqXg8dEKw59PP3eyW8fH7FV0NtrkFWNOWy7phPHZxPMyZvqTNNLrtWu7VHh/CEsoIxjMUV4iEGqzCfmRnIyJm+8zsaPy5CBlMN3pkqhahOw9jIXrOk5murPkk7cDpU+RD1OBFy5uOSdowUR5b1R22rAzsL/nmrQbFehaA=="
      },
      {
       "iv": "weWo/kqhucPadukh",
       "ct": "UK1lvg/07dvNjze53TTFT+j/OQlVQwuzBq92zTNH1SmVUfxjE2PCFF1kN9jHF6IEMr3hidmm7hiqNI4tmttZVxaSQXB36kP0js29SuTnV3JkvcmScUIqKXHXdAlS0Z3jcgSeour9jVDzCXJ4OVSBoBmwxvrND2oAM4kRjmU/40BW6hqiBpm9a1rHhVhCRZt3QD8jJlYdlIOmPn/TZSH4VVtOmRVj3i37xMq3eQkKMNhtdVkwEzv0aqBTaq3ObsxE/Ihn6KlMpY7bsBelXcgg7h0jtRu6xgFFr1kvsapTc3WirUe4F5ItmmrIhEvQYkUtI8D/Q2IgSqv/ftkRaq1KDNO9MyWqRBmDqmUxYGlReB2+9LNWyTk6JQlags+B9hTQ4g=="
      },
      {
       "iv": "BLiE5K7rAu2sk4GG",
       "ct": "DbdWVsla+dSQn08yhMxGxKn6M19aqU1gfkOQ+IJqefaMfh5oc50UfnUy6Tz80QggfsJjZkZt0zwKoTXz9/YOY2CKsZFD6HKWN1RPaESDUeJM4HsASjTHl2E7rjjBnEFiFWNFI6xViEH71EcgEKqEu3KC0ogZ+toe1W3vsbqdhOuFnaCqaqFPEIjUAAW/+oLS0MvQQjENUegohU3WvBYQOcE70XESrJQwMxp18IOJgyD2q7K3lbBprVFgEgGpfwgcktZxzHSqDVHW/gPmjcwmp8u88QPJ5LtuiPPD8q8eMMzAVQ61qHPSBAp9b50wzqZ07fETQOt+TFKXDRdGZwEDu3FEqZJghfvXDr6siBaC2YnREVwZaFLh5J8lqJ/VKUTbVQ=="
      }
     ]
    }
   }
  },
  {
   "day": 3,
   "title": "Beim Trödler",
   "story": "Eine echte Offiziersuniform bekommt man nicht einfach so. Sie wird beim Schneider maßgefertigt, und jeder Offizier ist in seinem Regiment bekannt. Wer keine hat, muss sie sich zusammensuchen.\n\nEure Kollegen haben die Trödler Berlins abgeklappert. In der Schwedter Straße werden sie fündig: Otto Pagel erinnert sich an einen Kunden, der vor wenigen Tagen Teil für Teil eine Hauptmannsuniform zusammengekauft hat. Den Namen kennt er nicht, aber er hat die Quittung aufbewahrt – ordentlich, wie man in Preußen eben ist.\n\nPagel redet viel und rechnet ungern. Bevor ihr seine Geschichte glaubt, rechnet nach, ob sie aufgeht.",
   "evidence": {
    "kind": "document",
    "label": "Quittung und Aussage des Trödlers (nachgestellt)",
    "text": "ALTWAREN O. PAGEL · BERLIN, SCHWEDTER STR.\n\n1 Uniformrock, gebraucht ........... 6 M\n1 Offiziersmütze ................. 250 Pf\n1 Hose mit Biesen ............ 3 M 50 Pf\n1 Säbel ............................ 4 M   ← zurückgegeben!\n1 Koppel ....................... 1,20 M\n-----------------------------------------\nStammkunde: 10 % Nachlass auf alles\n\nAussage Pagel: „Den Säbel hat er am selben Tag wiedergebracht,\nden hat er sich lieber geliehen. Bezahlt hat er alles zusammen,\nmit einem Zwanzigmarkschein.“"
   },
   "task": {
    "type": "input",
    "question": "Wie viel Wechselgeld hat der Kunde zurückbekommen?",
    "placeholder": "Betrag in Mark",
    "hints": [
     "Rechnet alles in dieselbe Einheit um: 100 Pfennig = 1 Mark.",
     "Der Säbel zählt nicht. Der Nachlass kommt erst ganz am Ende.",
     "6 + 2,50 + 3,50 + 1,20 = 13,20 Mark. Davon 10 % ab, dann von 20 Mark abziehen."
    ],
    "hasLetter": true,
    "lock": {
     "salt": "uFPeLC4VM9mL4oyP/ePlXQ==",
     "iterations": 50000,
     "locks": [
      {
       "iv": "ynuAeEe5vFqzCvaH",
       "ct": "H17sr/vl/0viAudcnnTCFszTIWRN4iepLyestc4h6YoVdlnfMHmKqKT1Ilbl9EJaVP5ps6Z4mAgBOumgCxb6fKIKVsBqIE9hq7h6YI+2sILm7lAlLEmzldNaCapFISNgGNI5KaW8KCxTs/UxqfSCTJQ9artrG/M6RW/K2NxKuiUqjh7nO0Z4690ERHMjUAPbKYat0xdmUXeXQ40Ni34RMjcgYld3XF1yT0mMy9izIAWoikTlkM3laOE+J+T0AmpAyANL8bqUzYzaClpRvho="
      },
      {
       "iv": "fu94gB8TTISR3ViR",
       "ct": "rWZWBNHq8/i6xd55+lWddB3k2wpMdHnJ0yQ9XyjEbCm3R8SfUNnsDXBiSftLqeI5T9ZSy9wb5Udp0OF/HdRR8g+KhqZRDZNBD0Iu4p0Jt3JvBFPDx79eCUH/Sl8wff4RmkRTuAvkXMUr8xaCiFyMpGJAZnXerwcdMr/DTkeFIvV38uSMFfSn704M21e4Qp90d67m8RO/njusYNxP5dtl2uh+2UQ77e/iABlwzB3q6OOninNBOocgouk8L1Hl1UEdib1Gdy+Ih2dwP97Y5q8="
      },
      {
       "iv": "pWYp5/m4+LE1n1pG",
       "ct": "kQ8CMkdhAOfL+wQmxC3v+08P2WY9YMOgyEHM+qoWU+o0d0e+TKmoEeVcWgQoUk0rBTwrHvtXrEop8c0EtekA9ZsTYh6/m7q/PAY6XQtPC2+7N1K56+qlrI7NSIIjWLp7zigbEMiRC7F+ate1LDXtWwoq5/H4OZULCfcLuquOSIfNGsfl6hVyfb1Ucyy3iavq0aSOZdN7Tp4XjfYJxoh5r8p1T/qkrCHUtfYZ5dviMZcWHAU5QMMNjM+uOWn1oDttyHUN6FaVo+uZyVakL0E="
      },
      {
       "iv": "atOYW9lXf88B58/c",
       "ct": "LJHYuQLjqUkEFh/uWdXwWcGiEDVEpKZvGrHIYo2Finp8LekgatccasseFOw9Y1j9OKy2tEtCLCEqOyENWgmDBtHgJjm77BQ0jSl2Sn1DtWck/mswCrFTZwSu09acUmckNtISaFocRR+bq8j7tcEzN2bwdzGgqpHYXSS4obVVs7sPc3dXfZg0QXaO8izyZkZ3uaajdanPKsfjMH0K2G76GifKvsHg+CWkYg1kgYrvfyL7wOCqtHtfAC1itilyFYCmCoLD1ogEt6apY/guxg4="
      },
      {
       "iv": "sPezu88xZWzoDqQo",
       "ct": "6Puedyw+GL7sUaG3S6QWWqlnkJvNj7Tsnb+keVaACk9GTGGSOgzfJ+iYAqG1MwD02WxNhL/StA9x6VIT5akHogt06suALmygmPqgUPWbLitnqfwYP+sRRl8zWzpzIfAHgAY194msNzPzeihnSYuBh+z3mBnem+Txotpjs6BaYObpSOc0BSpeII2q/VHgvTB5dS0bSw5lVYJ2/Q2Ww2Ftp1acTsHggeFHeOFevkMk9Jc3x3R61hvk+R0p175t73DjIGSz+qDEBdsA01G4A0o="
      }
     ]
    }
   }
  },
  {
   "day": 4,
   "title": "Der Zettel",
   "story": "Ein Hinweis aus der Bevölkerung führt euch in eine Schlafstelle im Berliner Osten: ein Zimmer, in dem tagsüber Arbeiter schlafen, die nachts Schicht haben – billig, eng, ohne Fragen. Der Vermieter erzählt von einem älteren, stillen Mann, der seit ein paar Wochen nicht mehr aufgetaucht ist.\n\nUnter der Matratze findet ihr einen Zettel. Die Buchstaben ergeben keinen Sinn – jemand wollte offenbar nicht, dass ein Fremder seine Notiz lesen kann. Am Rand steht ein Hinweis mit Bleistift, wie man ihn sich selbst als Gedächtnisstütze schreibt.\n\nDer Schlüssel steckt in euren eigenen Akten.",
   "evidence": {
    "kind": "note",
    "label": "Gefunden unter einer Matratze in einer Schlafstelle (nachgestellt)",
    "text": "WPVM ICAEMQA SMQVM IZJMQB",
    "footnote": "Am Rand mit Bleistift: „Schlüssel = so viele Mann, wie im Rathaus standen“"
   },
   "task": {
    "type": "input",
    "question": "Was fehlte dem Verfasser, um Arbeit zu bekommen?",
    "placeholder": "Ein Wort",
    "hints": [
     "Der Schlüssel ist euer Ergebnis von Tag 1.",
     "Jeder Buchstabe ist im Alphabet um diese Zahl verschoben. Geht zurück: W → O.",
     "Das erste Wort heißt „OHNE“."
    ],
    "hasLetter": true,
    "lock": {
     "salt": "Casal/1HVAzzS1sph1DTXA==",
     "iterations": 50000,
     "locks": [
      {
       "iv": "ufElzzLWo5wlNI3j",
       "ct": "JUIIyaq8HHrnrF90BWaDbUc4yGqY9jSVr3CfFc13DHv4Tw/IrZGswftybNfrT6zsPv8hy6IHKyuDmqUXktaOSddpjl3+aYz8586JyFidTxnf+RqZPAHpRN7zXu2kpQIsi0Nuq1u7vlqbODgOBSD1HveXh8niRgh3gtcixmiZ+3abIqg6LVsA7kJ2q3cQABKc+QNzgWz9+mk4xR0+0KRYsAeO2Qzuh0xsBNRnTCAsP9M="
      },
      {
       "iv": "Kqzk3aBv8Dg1qZHf",
       "ct": "58K3BEKphPcNITsly8pftPwJYWYUMm4wnFUM8qo42+mmVKEhTsUMmr8e8sWBKJIAmH/d+3cShiCBAmOV/LeUtBfyr1nl94ldGGR8lKozZrryOwm/epNwYm3tqAKL8+P793LdhQnAIwHWmypeAkXcNuD6rJrJmLMVlGa11ah30d5VaUDYk+pY5+82Nu8G+1/+b+QasjMwA+Ntii8i/DS92ZjhwB/TSvwHEHG9UsUWm+4="
      },
      {
       "iv": "rjIEj0IEvDCLCpH+",
       "ct": "WriE9I6AAh2JpMIFxOeZEGzuWGbvxQOiqYi5PQFJl7YfVrXgAyy245sCAHpWXl78pKG0F3gSGUsHeYl1pzAC/aL2zf7oZiWNVvNcL+mwqcAIqmKObW8PX4sEuo9VpJ15HjacppdPtxdImT5667R1jU4e2rhDti4MpJlo9OsU+kOsEVzBIGotgIp95k2kiP269NSjyS0pIkzNT9KFNErT5Yt+dNyn6jMD933am9hId/4="
      },
      {
       "iv": "2MazchR6CZ+dfkZf",
       "ct": "lz9GXo+psmChn9xp7x7xji4kDQ0baNcImwsOm1PwwwiI0yj0c9tmnMxM5oi9mevA42Gd6jaOpdqvlmYHlmhGyevPmXO3TeMPgCCfSQ7KqNxckqZygFwQKK1NMaQUGMJCZEFgIWYkcIjMGe6lNE1TVqtdEEBHfAYHUIwCRgYmqfzYy2O0ZdLbbHp8NutWOdZYDp1dpR50ISjrVJbhBtGfCcA8fkdstEPXSdsvG+hGiic="
      }
     ]
    }
   }
  },
  {
   "day": 5,
   "title": "Die Anklage",
   "story": "Die Zeitungen überschlagen sich. Der „Hauptmann von Köpenick“ ist das Gespräch der ganzen Stadt, und im Präsidium stapeln sich Hinweise: Nachbarn, die jemanden in Uniform gesehen haben wollen, Wirte, die einen verdächtigen Gast melden, Offiziere, die sich gegenseitig anschwärzen.\n\nFünf Namen sind übrig geblieben. Für jeden gibt es einen Grund, ihn zu verdächtigen – und für die meisten einen Grund, es nicht zu tun.\n\nLegt alles nebeneinander, was ihr in den letzten vier Tagen herausgefunden habt: die Zeitleiste, die Zeugen, die Quittung, den Zettel. Nur eine Person passt zu allem.",
   "evidence": {
    "kind": "suspects",
    "label": "Verdächtige (nachgestellt)",
    "items": [
     {
      "name": "Hauptmann a. D. von Brandt",
      "text": "61 Jahre, echter Offizier im Ruhestand, besitzt eine eigene Uniform samt Säbel. Laut Kurliste am 16.10. in Bad Ems."
     },
     {
      "name": "Emil Kaschke",
      "text": "34 Jahre, Schauspieler. Spielte am Schillertheater einen Offizier, das Kostüm hat er am 15.10. ausgeliehen."
     },
     {
      "name": "Wilhelm Voigt",
      "text": "57 Jahre, gelernter Schuhmacher, mehrfach vorbestraft, ohne gültige Papiere. Kürzlich aus Berlin ausgewiesen."
     },
     {
      "name": "Otto Pagel",
      "text": "45 Jahre, Trödler, verkauft gebrauchte Uniformteile. Stand am 16.10. laut Nachbarn den ganzen Tag im Laden."
     },
     {
      "name": "Fritz Lemke",
      "text": "29 Jahre, Leutnant der Reserve, kennt den Schießplatz Plötzensee gut. Kein Alibi für den Vormittag."
     }
    ]
   },
   "task": {
    "type": "input",
    "question": "Wer war der Hauptmann von Köpenick? Nennt den Nachnamen.",
    "placeholder": "Nachname",
    "hints": [
     "Zwei Verdächtige haben ein Alibi. Wer besitzt seine Uniform schon, braucht keinen Trödler.",
     "Was ist dem Rathausdiener an Tag 2 aufgefallen?",
     "Frisch besohlte Stiefel, saubere Handwerksarbeit … und wer suchte Arbeit, hatte aber keine Papiere?"
    ],
    "hasLetter": false,
    "lock": {
     "salt": "zZV8zJr9xHmT1nxkQvfPRg==",
     "iterations": 50000,
     "locks": [
      {
       "iv": "HGxtotxmGhZ+fVqB",
       "ct": "xNydI/NqF/Y+Z/mwhRHsiOmTIhNCMhJ3evt98ZtI/o5kmdh+txgFxPrB/55t0IzZXQAdefQciLTA62cr/gRgN6YCjbnQtf8ZeqCBS2Pdb+mtc5r8ao6f7Sxqlda7XxR94ZbKZew4rWNNd+HvWxOUrPUkbcUfXE/ODx4VNGBSjUhPPJnyEfsdMF/ncZTMhhQB/R+KuXbz9SJX9azM3bT/ibi0jEk9GeO/tb+ETq7sw3uVH+H/2vMHpa3/bkBlZAdm5PMUcr6/pWxgmfM8rHfJ885G0v7ebPsUafl7rUcoHSrycaAVwz/HcN4LeUYGsoDxKAC1ho1t95MU9KLLC6uwqoMO/a0MBmmwLQ/Eax9hLJYUBjCL0CAJlKgzoqa4ezNg5hEucbomsCz8nvORhiu1gGi4B2eGN2Akg8bG3KSB3vOp5UvS6IXgUUda5Ay8tAEQ"
      },
      {
       "iv": "vBZ/m409B1pRCnh7",
       "ct": "BPm8c3l+lMp0Vvz9pqdfveqki3qJdsCCNZqPr3FwbpbBiDF+NV+HHsr5mvBahgcBS2TOXmL6GQQHJ5aAaNWfZWotVpWN0FK99g/49Fxm9uYZ8NwkTbSzBSiNcJ5DkitYkycOz/4lnnJ+oP0pRm6k954Y8/p6+pCXQKW2UtLfqAV5ynmPTma6qqJHdshU1hdaYA+N7/l8RMne5lgFsN63MouL44fpE8PnhlTG0FXynnJmUXetfb+PwGJqS8LdufEy6cbkSzHHwQTl9wxZZJsvfiq5kRDwOKeJVd5GshlnO6QFzbom5W/AL3Al82HpYweFqxtmpNjxTlstnWKX5OCLxyNqMUX72ptprFCtYAox6XidVdmZZhoB8osOBkEq5v1OLG7VNDM9QR2iEDf6q6aF6tOuO0ApcF9hC8XuLiB8/IiBbsWMbXQKoubGgFMS5Wzr"
      },
      {
       "iv": "9B9qoEsM6RdmTWWM",
       "ct": "AxUkcZF0QZNP+xdkl/5lB+ODEXWG2RlW+b/02KLpyfrwI9RJh4LSB0h05LcqcPZebKbmgiK/doocdDpy6HzoHN8KikK/tt+w/a+7CpEHDZUcvCLsxNSba59K3EL13dQo1QWoEhMojzVL1pxBn8x/lpFGWUTDfhhk8JStObu9d1++QFttRox8dPNEfV0K/YZ+mO6LsYdLlbY7dWorwCVOeTtHE9Q+3jLsvBPDx3+aTMreAhp58UvCM9p5/5e760TQ5srofCJz+Mke1TV05BidOvHG2cehtxGvd2RmG35f+IZb3O8Ifhh5DdnTsRcRqzNT4OSuzEHwfMSGRqrVhNma7N1fNaKrlY1UoL1eABeyL67WLDE+7x+S9zWwNuyA6y7EyDHRApVQieBvDdho6LLHzMVrHSaPoyh+Gh/Opop2/Z0tLbPzv1ABx3H5JZn2GUUO"
      }
     ]
    }
   }
  }
 ],
 "finale": {
  "question": "Was suchte Voigt in Köpenick wirklich? Die Spurenbuchstaben sind durcheinandergeraten.",
  "lock": {
   "salt": "6dw6MlmWPZieW+6RaDPwJA==",
   "iterations": 50000,
   "locks": [
    {
     "iv": "Cn989e5Ba72n+nT+",
     "ct": "quCXdxDtb07HHSWmGql7Zj5yuNa0m6yIIFQoQQVsEI89Dk0k232eSVBl5RWWl3tcswVB8wwjRZoIlvPhWRnxnZYlEoeesCAc+qJ8uX+9L98ozysgzU4M4s0JuYrDIFkkqjlN8P1tjKW/1kuhieiLyEgj/KCPMVYbYNklvkwuF4TLcokX7N0LyKYxlKtM/kfqxqfcWEf22rMwsOEjE46WfccNyMY10Lo8v30qucBUk5sPKAu7uBCpt1Aa7fZuDGMFTSELC871WPlSdwWSS/pmAjKarIez+E1mmpHKviw+qmCyA43x9Hh51L2Wl9KQg49DJ7vudQrHwDfjriLUtBvovPsWvNpxdL+S37txryyv2UiqzsEkEPJi8LygWPp7PMJNRqA+2J+Z26nOYW6dYSu3X0t9SRfe4F61XIh7Zt/tuJk1JqS5WSRwKkrKl3l7mREuiyeAIRlgvZUP6hKqAok0ddxtun8qM4Bva2GlBSwIqb07Gwc9jEaTEkaDdA+tC0A6u1FWDPZ5pw5iKfQBSnxP1h8OX220ysXPxlzbzn50xLlPJAk0Eb5nEkbX6MyVEPU2djUVIdce4aPtG1H+YBiBnH1NILLxerYSKMvGV5HUBlHus61iIkgPSan2YxWUAUhHg5wini338HOQ7dPQwWIO51law26Q9SzjDrGAP6FdqhyphUVSu5Y2hTpSot7AyP5ncqjLO5ttmuuBJjQlbF0QwULEwz6ttqlDv6mr60OdQs7XZzcwSNpPrZws/UXDK83/clgaX5NSNzOQM3jFudE2IhMUMcOwQLqvtLBHVz1tAd3tMZ7GQ5acWkZaQ+Zf1QfjMfGrOV+JrTRlM6E3saxAi3xxTAnp2S/2l0C7AAW2I599T/ChA8JU5RfinTKWHhcYsQzxBLED+MFQdf6mra21MomlPs78+8cTtWmb98XZTerGdIRxoNsZhsKeU+FwtiUu88e2TaMlpRWn04bWRgxzKGOKXcyd2ncgvSLFp8qW/CvoGnI9f6tG79rbeQJhTZ2x3VZcl7XQ3wMm2N01OblJ7ptEMUtQosV8sDm5zdvDQcx0cx5Edak21mMX2qNIe9OKcfmoEkC8LVsSGR44WTcDnXToa6aEPhkfhUGUkW9cgC0aa3Ee/2HTOc7QxKq9qHXYUg=="
    },
    {
     "iv": "1jDrCWf4QFWaEgB/",
     "ct": "gXfNrEqFCVMZTpCDUzjL17jw0MlLLspzzHAA+9Cwa0T60i70u00mrJIDUou8yMhmd9II5A4WslpbZ7cNhwJLePAdmqhVsWP4uZ1xhWqBeqUpaUR9pFT5SIEIsJ/5p7pue2GC2M4I8uGa+Qqpk9KvVR+01A24uPxWxo4NaACAwX7VnumWYkN058qz+vxrZpgRRLVuuelknDK9Vux8cO9ABHb7hP48yXHE7ncwYYn94ppG9CQsRcxsDmOYnL4/6LpDSxS5IoLNhXl18r93pQ9QntfyFX5TbkWIEP7MBMCbtlzRD2QucAXrqJzU4oh5HuVOFd+bKmsYreu8yiSs/gKMidcrd5MfUqxDQtRdnjDX38BhUbMokX0EwRT8aOVUkGgq/LEHsP/hr6PVpSLyr7tNinh/2Cn43rJcdpZKBu2Y9VsPax4hNP76cIIvXr7CSVxZKLbw42q+i6rqWSDIF2KfO+uiOy3S5qrr9Lv2sz1lS0gWtWcb1pajQ5t8Un6Jwv/hRfBYcen9tqul2xZf6baLW2+Efi1ldvWKQ/2sPyiRZ3Csv6oydsQnslX8O3NbXl7/K3kZAXTP0ynFALDTrlha7uZEW54S+/EJdhyizIivFfX2mSEtKHsHIpfyHKyIgMFhSe7J1kVvEidqEIe/K+gSHsesMllsYWc1T5anKnxVfYEbXD1/5bQcs3Q5bGXNBbn6SCf1PXxQd5YWheRjd/bTbhcf/ixFk7ASY42pSm3Id6EmD6PoP/pRHvu74Qb+yLu+mNwwK93+92+v/9CDpkewF63TE1cySfWykBwFaFj5fUcI8FtO1soSfgP7ZEqxgnMrHyiaAlPD1SeESLrrnvcyeHlQ8DiMPwktTVx4bNERpP+y1eM2ZnPwBKosVHvbjKJHllbZQMbd7sFKzTP6/aJqG2MUph56lVIxZRyxSEiI3N5Ro+InM64ZPBIA8MxwDKAGCb1YfmqjKda3EqlqNuI0lU91Ua+lzD5LjjGy/2XDpCOjKRQj3V9CH1Q3t6shos+qdJGEPKEn/0E/oeSTnnLTat21LR8yaGkh1Idhr8SsB/ZQ7XB04XTdyfmV+qVmQFLFYbSa2p56zeumwDxdI78c0graaKUiEPt+hpUb+gqt8CAKHzwId3tsKXeXU7zMukNzxQ=="
    },
    {
     "iv": "lTC1208hHvSbVTGC",
     "ct": "6+1xzPOqBa+lj/25XrUMjfzdR9XEyt5sZ2diRbxSZo8gC6pEG2Fzi4gjYf9Wi53o0OJ7/q5fG70Fo5OGhprvvqaF+bJ/O2HrNAYXnzesfm4pogkIwHapjGDXutX1/94JrpiOj1lZIJwbNVVjL5SFgg3c1KQLAEFlGuAXDtI2ur+uIGPdGpXVPlTjE+C9X+xRj34FmRhKvWgGSCUpax/HygSgMUj3551FDvGvYC+Aoom+U9RF3etKUbwxSU49azi8UhkHhsFHw1VFKRj5acpeqJ1qTBZkIVDpo7oRQ7y3auFtFa96WciDYdvu0RApavpXZk4k/DFunnIL5Hm2AIoXfzs/1Gh/NSzRSN/DtA+JoHeubbUnMtHumYWY13BfVaz2JyANJa58wWO1P/EO1czLgXp+lTKAeratdRr3gLw0rTA40ZjfNNkRNcDdhNws5oaw9NZuske0/9xPSrNi2ioe6RB28lNxTRYf8X2YBFW26p0Hzsi5MdWxLalhKdD7UmJCkEFY2N0v9ltk48LmM9j2fOb4q6OdVZkoeQjhma/s7w02Vm32I+A2AVtRw1LVhL3VM/gOwLe+kSOHuUloXwtGqAckg9kdWEBW0fC1eANoofEZuxl4jREP6zuXDGbeZIXPOeEwpmY06iL8+E+wb1kKd+TBRlD3jdtLtAOsL2u+zVWUBANXGisnvQlxoOIro9aszd/wnqq921Zy485j0hFgcZRGY83QPuqKElTQ1a0IOXm+/Ijcxu4y7TgGVJ9xHY55vRiPTN7bobwo3UHvF+tgtV0M3YLouDKUyxPPrWOamYrUzLRSxamvMupayPA1aYrhYN50/YyyF6tkSBG/7M2nqxBZ1D0zUKj3szlUwy2mVMTCTxB/4e94Wz1laMxo53zIdGZico2CrFw70yiWEFJRTVCoEChN2DgdeI/Fp3clToKdW3mwUEbUKk0GYtOzVTpEo5VqxiFTbkYMkX9OZEvq0+7kB4cUvR3nIgEzwTcXnDRHzz+nddG17It2DKTC6bdkqa5nShjYJZBy1V86R5ynayy4tdjCrajztQDMQjbxmp99rjHBL8hQOciDDpJ1ADExkBl0l22w2bgD20BG3MONwGQAfMEjUe3fV8w/EvDbIR6O5bAY2BFAYs1RIOASeiSRsg=="
    },
    {
     "iv": "y1Gl2T36i1pWSpe5",
     "ct": "aX52VBcozDG+cDA6/lANBOCmFpl3NMwl8lcsfzGypsjHxhzUlE0soHfUfH9XqHj1MdQITc0YYwsLFcroe+7Jfg9aVBxPAinNO07V6jAUw5No/xcpK/6LjSAywAV7pdJleJEnHX1cy2YaTY/Y4WxPdpoS3cpTZunYE3qJCfb18umhzhwBs2IeypkLknKKlVk9C4+1X7vrZk8fCeZW7F9y4fF5kEnV+rCfZZkuqEiC3+D4H4RPCEWO3+P331G8ItMqghq9KNbuo0rcmIrR52H3bp/ksILgsedaU1p+TXRPeUkOT4YRa8vLgYYIDtcu9jIw3U2EngB74xdOzLQM87UIzXWfvbPjw1MBlN5vJdSlsAdh2S7f3VfosiPp+17xXZJduHmWVXX6ll3NgPa3eECNTVxceCJllW+FsD+qY5nu4mkFRCUkt7/ZaGHzi3909Z+vQ7k4xVSDFdtag3BEqMIjFKeax2bw5oeOAcnI0h0AN7V3OTPzYVmwh8XNt0OOfDrWyOiZUSRUZl1YNXuvSRgpTerlsgIKCeOWovWQPiRsOMUfFWQu6npwHEVdHEzVonoDoU0BeU6+QfKijE/zSb5k1UUcaIuOzwr/vQny7bj8rs/3EeznnPSlZBBF2+uvS513pDXQOMQaprA/7lJBsUaFM+F5i/tPjiFoEeA0WMZtWNentN8/CXG7MAaShl1Md3+NbB8APFbgKKmvM79N+wD6HvBHGQDyXE4vAkkajM/dZ5JfpcN2DjMAEKxpz4Zu66ItX3DdxxZxJ8OB6ox7mRHOVDHx1FLzriIb/kaSQ0FmUmLNQoaWlIKbXEdGocQyMs6xppiPbLYaYYEI37p8m9ZLM50o55u8XgFBL8juvKHA19Wz6lAkTS0D5loFw2/v0uCA95lEeGyWlYfPgPBh8AGhb4dYZn0fFj/Sj23FUPx0MJ6+gx/DNXi/ZFmtLBvY6pL/zdZdaaNtmEA/SbUZ+tjCURe2ohspSYztcxJ1VDqF0rr0IyOzHMv+x6U2PIMAUuvnSJk4LO4P2Ss1p7P63PodUirEtwRwO3Z5CzPEAWOHt5c2w9Bs07YJ5fnGMnoWC6+DjhR5P4cxcMn/VWNQGKNvG7qNQvWY5GkA4fKnzMYLOaYsk7BHqtdmwIOlMfIVmtMJBw=="
    },
    {
     "iv": "aHLALN2uLVVUTNxz",
     "ct": "0t6QVbp+Wg5hdGdzFATqOUW0YTP20bcrDp3EoSnW2iEeGT/D4lc1B9MZ6gOewBITvd1MayNj/80aisNCkQ9RhGng8ZHiujSeQEG04dLRH0A/fcwihmrq4cGqWQu1QEbbUWy9+4P6kmWXz0i3nhsKu2VzK0PM9C0raUGNRyZAvjfFGUc+2qtRz/6qopQKvfQk0OOxmGILA6mJ7cbGHMnpbVIDbmY+f5VoffxeEaBsQ0nmAyXHBep4fAtUEzS/PV1m8zpzHB9KsUctbgzjsYAAaMc0E4sC/utAicEjKCgLJzQ3WCY/0Z50nkoA/R3gPbROWXclaZkO+o3DHW9dbnNQONvP20BylO8cK6QrgCCP+ac6likMwH80mMs/qjhAi2+QDVAeaFai07csl0NSkP/A3fvFE9MYNjjwukBUNxd6cm6XxQPAEIJ86C0rCmGyEoElBv0UTSIIf4PaKYt4GpoxfIFqS1RZCs5FCQ1qMEli/8OY1kHne4EFaWIFoVSJf6o648ZXPlktNTAaQ1Fb6dRdpVDwGI5mOvM02zWsGl9EXVj8a1kH+P9Zk/1jXnaZGFA+5gcU0jvaMg0fupEFLhcChFhKYyPvrAK8MtQvArQYDJjPuMc32uVub+KT+5eHRMAkc742bBzwImlwoMHqXBtVIC6WeLxR+7R6BZVKI22Pf09VX352cf2mY/nHjWdsHRSCHhOl8jSytiunXtCSvwr1wX7rdJg1GqkSREl+JzpVeg81V2yb5y11ZTqf1PKK7Zr4Qx+jVYZByeTBYZ7dCAi8JLFY0ZUw0YLfivmJ73BKLpBrMGN+xJ3PJ0ujeK3+MGHErprARigw+pHPc/VV8We/C6Nc9Ib9oC22PxPtAsPqfsNGrUynh+RLuoEn2+1FoRAaWM97pgO5AmCO4j5eno0NaRbWdZlz0XH5qEnmRgi1f8M1rpbGIqHfNMM5uj/7IZLUnp+WDEJYJMHOHBa0qd8KBWM6gLutjDQirfn+I/vSmpqhe3dyuaABB5zH1T0IQPtS43p3UqqjLtb3D/rjbrJn4hKnY8B9//oNLs8sBy8/RsXPfBNFqWBzm2191iROVRSuiOHNqFkTH/y38U8fBt5FUk+hnOUxTqCZuF4aj7Tszs+HtiaLMrBZ1Kic9aOEBQotow=="
    },
    {
     "iv": "h+UPLj3i+dlO/weZ",
     "ct": "qMRmmERGIyGbulzgfpUmF/lgEqxFohA0hqU5S5tXLM31ApJgQyWDH9y6Hiw4sD4egFlDGe4036I481P5FfmWwglDtAVWVrHGabUFV6OLftLzBoRc+vjq7e2uh31rgjmTOpdechjHmWe+xbwa2/ZR6mJg8BiEQcn7SVfOxjLZlUF5VD9hkkfvebvSSnC7Q/UtoUbtlZTe1QZrCOBXd0q45P0s8gb09HllwpW3QTQvO3mjqN/PQw5gYhvfamivKl44dOY45vukzlvduaUs3PIfuM9+0y41YaQ44apJu5+DrISyc8B4UVYc2NFVcnhC/Ciuj+4TW6g7ZtCamFH8d1Y1WIvqPpZjFOpiL1wjNBXOfUtyGIPaImNsLMH01GqBfaQKq2wr9jJnj+RU9Z4oBxvmGuL9G/KR6Sxbry63NRDOqNqC5Tp7YfBlIAR8eGBJSSzdSkLiKOzZkTgujVh+bMaOv08VFiY97SJECk40LXX1tRnWWcAROUQ65xbqT3J9VOK7+cE0igZRLf7i1hq45ZgWRNECoItKmwnUmwZKiozT5Ory46NBSXnr7o0hCD7+yoqr6eity/WQGpByoaiWMQa79tNDVkw02JXiFeLU32SN7/miyWmSHYIqOCoodzGi44bb2KfCF6jusDYgLfP/ErYqGsPeWyhhVpzQu2CZyei5D4PNgOq5zSWmxxJW1Aqb2ldhzmtiE/AzcKrauesYHoUinvi2RfjC1URkA9V9m242qYVME2bGX0d8R1yPLo9rseKs49+O+8r3VZJ877zGZMj/gmlt3Zz5a2aJXc1fFiNtbrtmv77VoUxiRcw//QDG4uJiJ8siRy0fBCjSoZlwYWsxH/9+fNt1WEWaGf0pOeQWWGd2Cob4KhxVdwWg08PcCDHNTpwZioJCsm4P4+yzgc6vZ0Debv0/en1EXOrnNiD2Z/GTbYuMDKvC+geCodAEe56sG1RqgjXzdJZHXUugiEgTc5GEwxdlD70HcLdqFjaVekfAm30udIOJcfIzFyDyB1z/MTD8PizoXOh4WYmRJJZAhVmj3RCshxaveTkE+6yEFaGiD3bmj0mJGrAYhtF6H24THacQgogEwOgkaIf8FfB9OrmdnbNNiBclqg261WEuuocqWPqQ/hbX1xmBZQSy+rriDg=="
    }
   ]
  }
 }
};
