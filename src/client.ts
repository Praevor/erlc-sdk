import { runCommand } from "./runCommand.js";
import { sendRequest } from "./sendRequest.js";

/** @internal */
export class Client {
    key: string;

    private constructor (key: string) {
        this.key = key;
    }

    static async create(key: string) {
        const client = new Client(key);
        await client.testKey();
        return client;
    }

    private async testKey() {
        const res = await sendRequest("/v2/server", "GET", this.key);
        if (res.status !== 200) throw new Error("Invalid server key");
    }

    public async command(command: string) {
        await runCommand(command, this.key);
    }
}