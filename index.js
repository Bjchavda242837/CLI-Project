const fs = require("fs/promises");
const { Command } = require("commander");
const { log } = require("console");
const program = new Command();

program.name("todo list CLI").description("CLI todo list app").version("0.8.0");

program
  .command("delete <task>")
  .description("todo list for CLI file based app")
  .action((taskname) => {
    deletetasks(taskname);
  });

program
  .command("add <task>")
  .description("Add task to file")
  .option(
    "-p, --priority <level>",
    "Set the priority level (high, medium, low)",
  )
  .action((task, option) => {
    addtask(task, option);
  });

  program
  .command('update <oldName> <newName>')
  .description('Update a task description')
  .action((oldName, newName) => {
    update(oldName, newName);
  });

program.parse();

async function deletetasks(taskname) {
  try {
    const rawdata = await fs.readFile("./todo.json", "utf8");
    //parse into jsobject
    const userobject = JSON.parse(rawdata);

    const tasks = userobject.tasks;

    const deletetask = taskname;

    userobject.tasks = userobject.tasks.filter(
      (task) => task.description !== deletetask,
    );

    //stringify and write file
    const updatedJsonString = JSON.stringify(userobject, null, 2);
    await fs.writeFile("todo.json", updatedJsonString, "utf8");

    console.log("succesfully deleted task");
  } catch (error) {
    console.error("Error parsing the JSON data:", error);
  }
}

async function addtask(task, option) {
  try {
    const newtask = {
      id: 5,
      description: task,
      status: "pending",
      priority: option.priority,
    };

    //read  file
    const rawdata = await fs.readFile("./todo.json", "utf8");

    //parse and push
    const dataobj = JSON.parse(rawdata);

    const tasklength = dataobj.tasks.length;

    newtask.id = tasklength + 1;

    dataobj.tasks.push(newtask);

    //stringify and write file
    const updatedJsonString = JSON.stringify(dataobj, null, 2);
    await fs.writeFile("todo.json", updatedJsonString, "utf8");

    console.log("succesfully added task");
  } catch (error) {
    console.error(error);
  }
}

async function update(oldName, newName) {
  try {
    // Step 1: Read the file [cite: 60, 120]
    const rawData = await fs.readFile("./todo.json", "utf8");

    // Step 2: Parse into a JavaScript object [cite: 62, 120]
    const dataObj = JSON.parse(rawData);

    // Step 3: Find the task matching the old name [cite: 98, 121]
    const taskToUpdate = dataObj.tasks.find(t => t.description === oldName);

    if (taskToUpdate) {
      // Step 4: Apply the new name [cite: 99, 122]
      taskToUpdate.description = newName;
      
      // Step 5: Stringify and Write the file back [cite: 100, 107, 123]
      const updatedJsonString = JSON.stringify(dataObj, null, 2);
      await fs.writeFile("./todo.json", updatedJsonString, "utf8");

      console.log(`Successfully updated "${oldName}" to "${newName}"`);
    } else {
      // Alert the user if the task wasn't found 
      console.log(`Error: Task "${oldName}" not found.`);
    }
    
  } catch (error) {
    console.error("An error occurred:", error);
  }
}
