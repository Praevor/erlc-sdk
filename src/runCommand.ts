import { sendRequest } from "./sendRequest.js";

/** @internal */
export async function runCommand(command: string, key: string) {
    if (!command.startsWith(":")) throw new Error("Commands must start with a colon");
    const res = await sendRequest("/v2/server/command", "POST", key, {command: command});
    const body = JSON.parse(res.body) as {message?: string};
    if (res.status !== 200) throw new Error(body.message ? `Error while sending command: ${body.message}` : "Error while sending command");
}