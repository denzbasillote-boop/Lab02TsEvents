"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const events_1 = require("./events");
const events = [
    {
        type: "click",
        x: 100,
        y: 200,
    },
    {
        type: "submit",
        formId: "loginForm",
        values: {
            username: "student",
            password: "typescript123",
        },
    },
    {
        type: "error",
        message: "Something went wrong.",
    },
    {
        type: "submit",
        formId: "invalidForm",
        values: {
            username: "",
            password: "password123",
        },
    },
];
async function main() {
    for (const event of events) {
        try {
            await (0, events_1.handleUiEvent)(event);
        }
        catch (error) {
            console.error("Handler failed:", error instanceof Error ? error.message : error);
        }
    }
}
main();
