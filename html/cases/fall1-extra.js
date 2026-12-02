// Ergänzungen zu Fall 1, die nicht aus faelle-quelle/fall1.mjs gebaut werden (überlebt einen Neubau von fall1.js).
// Neuer Gutschein: verschlüsselt mit dem Auflösungstext des Finales, erzeugt mit tools/voucher-patch.mjs.
(() => {
  const C = window.CASES && window.CASES.fall1;
  if (!C) return;
  const day5 = C.days.find((d) => d.day === 5);
  if (day5 && !day5.note) {
    day5.note = "Hinweis für morgen: Löst Türchen 6 und den Fallabschluss gleich am Vormittag. Wer bis zum Abend wartet, verpasst etwas.";
  }
  C.voucherPatch = {"iv":"9ltR1+n9VPpcC6Dy","ct":"CMLefDiG+bjh8JDEjmHWhr/JIRceHYfeLP+0vYUMTQkR3AX/UDEE2kgz5YyvDH2BwKtMiBe0ZRIIO2foGKcDXP7/xhgaq5XOasSWJMt0RHP+KHwb1c45TsLUqn4Axo1FmsWU/C/pwzNYppn0Ijhfg+GHXfn0rgCsavTS6CETHlLhR0bRz38lhNMnuCSBPkhtdEXR8hKO9Y5hwLFiIbRqZ8C7vprKmd29A1agNotvG07gPZ8xbR9GQW55tKPxtZSNHDPgB5QeLrXzqgTerUqO7ad6oHJqSA0clpYeW6FHRMeKPotp+t9x1W9UZS9PcAb5MTF6YtcSFw6ua/n6mvzphOZKF+9l0n8F2ghzD8V5+yN7Apv7kovUneT4NKpiaRPmB7Jcr5RLp+6raok7aThOkLAEIXjXnUppb3mY83VePfDKKYd3j7ldq6lmhC2cGC07y+uR/viV45Gs+FOSjZI3Elg3NuBh+WFtpwhha3GZBaVMITmk4DkdImAEpISxqZ6JGGEZsXmypci6UAJVU6ERzIgxSHZJiUR/IjmoGSSW9sK+giqnujZww5fQR0cAoH7+qtFaTNZIYEFLmLXFFH/eM4wdK+WiWQsfvLJPmTAeZ+Yr2A7ifGnarbz8dbCYza4="};
})();
