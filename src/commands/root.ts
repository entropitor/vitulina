import { Command, HelpDoc, Options } from "@effect/cli";
import { Console } from "effect";
import { SKILL } from "../skill.js";
import { down } from "./down.js";
import { logs } from "./logs.js";
import { proxy } from "./proxy.js";
import { ps } from "./ps.js";
import { up } from "./up.js";

const skillOption = Options.boolean("skill").pipe(
  Options.withDescription("Print the manual for AI agents."),
);

const rootCmd = Command.make("vitulina", { skill: skillOption }, ({ skill }) =>
  skill ? Console.log(SKILL) : Console.log("Hello from vitulina!\n\nAgent? Run: vitulina --skill"),
).pipe(
  Command.withDescription(
    HelpDoc.p("Dev environment manager and reverse proxy. Agent? Run: vitulina --skill"),
  ),
);

export const root = rootCmd.pipe(Command.withSubcommands([up, down, proxy, ps, logs]));
