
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

export function getDateString(date: Date): string {

    // console.log(date);
    // console.log(typeof date);

    // const d = new Date(date);

    // console.log(d.toISOString());

    // console.log( 
    //     d.toLocaleString("id-ID", {
    //         timeZone: "Asia/Jakarta",
    //         hour12: false,
    //     })
    // );
    const d = new Date(date)
    const result = d.toLocaleString("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
        });

    return result;
}

export const currencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR'
});

export function toDateTimeLocal(date: string | Date | null | undefined): string {
    console.log("date: "+date);

    if (!date) 
        return ""; 

    const d = new Date(date);

    if (isNaN(d.getTime())) 
        return "";
    
    d.setHours(d.getHours() + 7);

    return d.toISOString().slice(0, 16); 
}

export function formatDate(dateStr: string | Date) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).replace("pukul", ",");
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}