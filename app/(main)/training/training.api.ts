import { Training } from "@/interfaces/interface";


export async function getAvailableTrainings()
{
    try {
        const ENDPOINT_API_URL = "/api/training";

        const res = await fetch(ENDPOINT_API_URL);

        if (!res.ok) {
            throw new Error(`Response status: ${res.status}`);
        }

        const json = await res.json();
        const data = json.data as Training[];

        console.log("json: "+json)
        console.log(data)

        return data;

    } catch (error) {
        console.log(error);
        return [];
    }
}
