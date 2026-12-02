// Ergänzungen zu Fall 1, die nicht aus faelle-quelle/fall1.mjs gebaut werden (überlebt einen Neubau von fall1.js).
// Neuer Gutschein: verschlüsselt mit dem Auflösungstext des Finales, erzeugt mit tools/voucher-patch.mjs.
(() => {
  const C = window.CASES && window.CASES.fall1;
  if (!C) return;
  const day5 = C.days.find((d) => d.day === 5);
  if (day5 && !day5.note) {
    day5.note = "Hinweis für morgen: Löst Türchen 6 und den Fallabschluss gleich am Vormittag. Wer bis zum Abend wartet, verpasst etwas.";
  }
  C.voucherPatch = {"iv":"Xdl8DHerK81jNv1u","ct":"uYKD+PCqc6oHOO2FcVkzZqpUh/17WWWvvUjucnozIK9YjpAhJF6E/WZdu/ZzrVJdx5zv3we+CBg1fYyx5yAIcWOS6gBpV/sXo9C6bq0hcuoA4qW0RhcqsKK3Gt4RQzV0j2TIS8BV95Inuxn7GM2aHgYQpiFXf2X4auYD42ZhaugyczkcdliOVaETPRKie4TZlkK7abS4WQ5Gf3ueVMBeHQPpqbw0qUrsbiopwwSNxA5Sn9dIfyM57WDLb3Es83Z8Z/vBn3+x9ES8rg3gPzxmPQLaYA1pj1MirlY1lr3/zub9+YxoWdKMLWa/wlJVvmC0s/PDfCb/SIfYOxqcr8BqcDLPZcnGbmp6ndtPw22vm/nM0zGgiTys9J33A/KMZ8mpI2Ie40W8TwtqxeJFJ4pKqpNFSOUPnaYETAEsO10Y0EjQUQlroSQ/GCAKQshgNxsJxwilqnVHDR7HNnCay9fTFNSLMYlpjDQVfWtXGB5XGSn2fh6MjNwgUl/C3fxsatsIq6OsE0P/uR5PBHFJ22EGCz6eXpUKLzaA3XGli9ilk5n1WpCSRxvNBPpN0huaJEJy1NmVavRa"};
})();
