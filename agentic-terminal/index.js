require("dotenv").config();
const { Command } = require("commander");
const OpenAI = require("openai");

const { openBrowser } = require("./tools/browser");
const { saveFile } = require("./tools/files");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const program = new Command();

program
  .command("run <task>")
  .description("Run an agentic task")
  .action(async (task) => {
    console.log("Task:", task);

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: `
You are an agentic terminal planner.
Given the task, decide the next action.

Allowed actions:
- open_browser(url)
- save_file(filename, content)
- answer(message)

Task: ${task}

Return JSON only.
`,
    });

    const text = response.output_text;
    const action = JSON.parse(text);

    if (action.name === "open_browser") {
      console.log(await openBrowser(action.url));
    }

    if (action.name === "save_file") {
      console.log(await saveFile(action.filename, action.content));
    }

    if (action.name === "answer") {
      console.log(action.message);
    }
  });

program.parse();
