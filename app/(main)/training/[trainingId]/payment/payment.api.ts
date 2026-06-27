import { useRegistrationStore } from "@/stores/registrationStore";

export async function submitRegistration(trainingId: string, formData: FormData)
{
    try {
        const ENDPOINT_API_URL = `/api/registration/${trainingId}`

        const res = await fetch(ENDPOINT_API_URL, {
            method: 'POST',
            body: formData,
            credentials: 'include',
        })

        console.log(res);
        return res;

    } catch (error) {
        console.error(error);
        throw error;
    }
}