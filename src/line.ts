import { randomUUID } from "crypto";

interface Request {
    path: string;
    searchParams?: URLSearchParams;
    method: "GET" | "POST";
    body?: any;
}

interface RequestInternal {
    path: string;
    searchParams?: URLSearchParams;
    method: "GET" | "POST";
    body?: any;
    requestId: string
}

let line: RequestInternal[] = [];

/** @internal */
export function addReuqestToLine(request: Request) {
    const requestId = randomUUID();
    line.push({ ...request, requestId });
}

/** @internal */
export function getNextRequest() {
    const nextRequest = line[0];
    delete line[0]
    return nextRequest;
}