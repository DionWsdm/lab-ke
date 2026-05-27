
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

export function getDateString(date: Date)
{
    let result = date.toUTCString();
    return result.slice(0, result.length-12);
}