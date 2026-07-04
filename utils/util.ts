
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
    console.log("INPUT:", date);
    console.log("ISO:", d.toISOString());
    console.log("LOCAL:", d.toString());
    const result = d.toLocaleString("id-ID", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
        });

    console.log("result: "+result)
    return result;
}

export const currencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR'
});

export function toDateTimeLocal(date: string | Date) {
    const validDate = new Date(date);
    validDate.setHours(validDate.getHours() + 7);
    return validDate.toISOString().slice(0, 16);
}