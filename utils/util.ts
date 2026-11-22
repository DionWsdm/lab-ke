import { formatWibDate, toWibDateTimeLocal } from "@/lib/wib-date";

export function entitle(string: string)
{
    let result = "";
    let capital = true;
    for (const char of string)
    {
        result += capital ? char.toUpperCase() : char.toLowerCase();
        capital = false;

        if (char === " ")
            capital = true;
    }
    return result;
}

export function getDateString(date: Date): string { return formatWibDate(date); }

export const currencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR'
});

export const toDateTimeLocal = toWibDateTimeLocal;
export const formatDate = formatWibDate;

export function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}