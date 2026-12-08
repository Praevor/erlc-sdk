/** @internal */
export class Client {
    key: string;
    requestInterval: number;

    constructor (key: string, requestInterval: number = 5100) {
        this.key = key;
        this.requestInterval = requestInterval;
    }
}