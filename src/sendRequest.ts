/**@internal */
export async function sendRequest(path: string, method: "GET" | "POST", key: string, body?: any, searchParams?: URLSearchParams) {
    if (method === "GET" && body) throw new Error("sendRequest: request with GET method and a body is not allowed");

    let response: Response | undefined;

    const url = new URL(path, "https://api.erlc.gg");
    if (searchParams) {
        for (const [key, val] of searchParams.entries()){
            url.searchParams.append(key, val);
        }
    }

    try {
        response = await fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json",
                "server-key": key
            },
            body: body ? JSON.stringify(body) : null
        })
    } catch (err) {
        throw new Error(`sendRequest: ${err}`);
    }

    if (response.status === 429) {
        const retry = response.headers.get("Retry-After");
        if (!retry) throw new Error("sendRequest: Rate limited and not provided a Retry-After header");

        setTimeout( async () => {
            response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                    "server-key": key
                },
                body: body ? JSON.stringify(body) : null
            })
        }, Number(retry) * 1000 + 1000);
    }
    const resBody = await response.json();
    return {
        body: resBody,
        status: response.status
    }
}