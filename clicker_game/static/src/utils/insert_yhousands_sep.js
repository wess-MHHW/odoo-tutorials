import { intersperse } from "@web/core/utils/strings";

export function insertThousandsSep(number, thousandsSep = ",", grouping = []) {
  const negative = number[0] === "-";
  number = negative ? number.slice(1) : number;
  return (negative ? "-" : "") + intersperse(number, grouping, thousandsSep);
}
