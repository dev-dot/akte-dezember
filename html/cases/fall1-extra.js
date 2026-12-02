// Ergänzungen zu Fall 1, die nicht aus faelle-quelle/fall1.mjs gebaut werden (überlebt einen Neubau von fall1.js).
// Neuer Gutschein: verschlüsselt mit dem Auflösungstext des Finales, erzeugt mit tools/voucher-patch.mjs.
(() => {
  const C = window.CASES && window.CASES.fall1;
  if (!C) return;
  const day5 = C.days.find((d) => d.day === 5);
  if (day5 && !day5.note) {
    day5.note = "Hinweis für morgen: Löst Türchen 6 und den Fallabschluss gleich am Vormittag. Wer bis zum Abend wartet, verpasst etwas.";
  }
  C.voucherPatch = {"iv":"SkyMW5QdooodEx/8","ct":"k5gXAMQHmY+FX6UI2eHNOF11eT3GGimduYm3RwptphzLoJTtwoew3KIJYXptXWltRJ2s8Chgzz+VqSVbpXFSpWyW0SlBbmQYbxcG89fg3Bmm2HI49BDkiLM4UrNQEkzB26b7bOcoiYfuJuLfMoVZYA4+UPV8WYWtrVUGRJwnItMVBxnLRRp4oWZgWlIalNU6KgpY/b1VgF5PgXHHc3jIRWLy8J62oS3tuECStWiTedCQEnC07nvVqIh3Ag+dmLUu3izUs3NW0NbJPinl9/qmVymztynHey5dqNdMs8Zg6LX6SukAU6RuBehv2yVzx0SeeF5TgkW9K2mR1q4bjdhZ1PNp8f8BLvK4/gYUjTGO5T2p8qjFY3JbuA8QfQOXzjfDeQFpNmjW4/BTq13MF3sCyUPwfwG7MCDFflSbE4I0xmSnTW+GgLk+n2ui7oSOZgv3Andq6lzxR08t5o1vx1enp+P+JammmgEIgtTLGMn93rp1sM5n+q9Q2cck4yh5hUFTsoqpiCUDoZuKhfpruIvJcaEMQh4RzCfJ+AdqUGaJzAbnRYPLZ+y2yR5YSsuGVNnTmwXqYAUAM3rX7XrpNJHbszLQXctkkD9OQWlNYn2VF5k="};
})();
