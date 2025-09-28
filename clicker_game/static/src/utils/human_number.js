import { _t } from "@web/core/l10n/translation";
import { localization as l10n } from "@web/core/l10n/localization";
import { insertThousandsSep } from "./insert_yhousands_sep";

export function humanNumber(number, options = { decimals: 0, minDigits: 1 }) {
  const decimals = options.decimals || 0;
  const minDigits = options.minDigits || 1;
  const d2 = Math.pow(10, decimals);
  const numberMagnitude = +number.toExponential().split("e+")[1];
  number = Math.round(number * d2) / d2;
  if (numberMagnitude >= 21) {
    number = Math.round(number * Math.pow(10, decimals - numberMagnitude)) / d2;
    return `${number}e+${numberMagnitude}`;
  }
  const unitSymbols = _t("kMGTPE").toString();
  const sign = Math.sign(number);
  number = Math.abs(number);
  let symbol = "";
  for (let i = unitSymbols.length; i > 0; i--) {
    const s = Math.pow(10, i * 3);
    if (s <= number / Math.pow(10, minDigits - 1)) {
      number = Math.round((number * d2) / s) / d2;
      symbol = unitSymbols[i - 1];
      break;
    }
  }
  const { decimalPoint, grouping, thousandsSep } = l10n;

  const decimalsToKeep = number >= 1000 ? 0 : decimals;
  number = sign * number;
  const [integerPart, decimalPart] = number.toFixed(decimalsToKeep).split(".");
  const int = insertThousandsSep(integerPart, thousandsSep, grouping);
  if (!decimalPart) {
    return int + symbol;
  }
  return int + decimalPoint + decimalPart + symbol;
}
