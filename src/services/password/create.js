import chalk from "chalk";
import handle from "./handle.js";

async function createPassword() {
  console.log(chalk.green("password"));
  const password = await handle();
  console.log(password);
  console.log(chalk.green("Password criado com sucesso!"));
}

export default createPassword;
