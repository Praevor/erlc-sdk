import assert from "assert"
import {Client} from "../dist/index.js"
import { describe, it } from "node:test";

describe('fail on invalid api key', () => {
    it('fails on invalid api key', async () => {
        await assert.rejects(Client.create("invalid key"), /Invalid server key/)
    });
    
});
