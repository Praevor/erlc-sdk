import { sendRequest } from "./sendRequest.js";

/** @internal */
export class Client {
    key: string;

    constructor (key: string) {
        this.key = key;
        this.testKey()
    }

    private async testKey() {
        const res = await sendRequest("/v2/server", "GET", this.key);
        if (res.status !== 200) throw new Error("Invalid server key");
    }
}