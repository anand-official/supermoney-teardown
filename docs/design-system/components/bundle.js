/* @ds-bundle: {"format":4,"namespace":"Supermoney","components":[{"name":"Button"},{"name":"Chip"},{"name":"Avatar"},{"name":"Input"},{"name":"ListRow"},{"name":"QuickActionTile"},{"name":"PaymentRow"},{"name":"BankTile"},{"name":"HeroStatCard"},{"name":"BottomSheet"},{"name":"TabBar"}]} */
window.Supermoney = (function () {
  "use strict";

  // Class-name constants so consumers don't hand-type the "sm-" prefix.
  var cls = {
    btn: "sm-btn",
    btnPrimary: "sm-btn sm-btn--primary button",
    btnBrand: "sm-btn sm-btn--brand button",
    btnOutline: "sm-btn sm-btn--outline button",
    btnDisabled: "sm-btn sm-btn--disabled button",
    chip: "sm-chip",
    avatar: "sm-avatar",
    iconTile: "sm-icon-tile",
    listRow: "sm-list-row",
    quickTile: "sm-quick-tile",
    paymentRow: "sm-payment-row",
    bankTile: "sm-bank-tile",
    heroCard: "sm-hero-card",
    sheet: "sm-sheet",
    tabbar: "sm-tabbar"
  };

  // Formats a rupee amount the way every payment row in the app does:
  // a leading "₹", grouped with Indian digit grouping (lakh/crore), two
  // decimals only when the value isn't a whole number.
  function formatINR(amount) {
    var n = Number(amount) || 0;
    var fixed = Math.round(n * 100) / 100;
    var isWhole = fixed === Math.trunc(fixed);
    var parts = Math.abs(fixed).toFixed(isWhole ? 0 : 2).split(".");
    var intPart = parts[0];
    var last3 = intPart.slice(-3);
    var rest = intPart.slice(0, -3);
    if (rest !== "") {
      last3 = "," + last3;
    }
    var grouped = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + last3;
    var sign = fixed < 0 ? "-" : "";
    return sign + "₹" + grouped + (parts[1] ? "." + parts[1] : "");
  }

  // The app's one state rule: inactive tab / disabled text uses gray-400,
  // which fails 4.5:1 on white. This returns the passing replacement to use
  // in new work instead of the real (non-compliant) token.
  var accessibleReplacements = {
    "gray-400": "#667085",
    cashback: "#027A48"
  };

  return {
    version: 1,
    namespace: "Supermoney",
    cls: cls,
    formatINR: formatINR,
    accessibleReplacements: accessibleReplacements
  };
})();
