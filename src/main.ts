import { handleUiEvent, type UiEvent } from "./events";

const events: UiEvent[] = [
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

async function main(): Promise<void> {
  for (const event of events) {
    try {
      await handleUiEvent(event);
    } catch (error) {
      console.error(
        "Handler failed:",
        error instanceof Error ? error.message : error
      );
    }
  }
}

main();