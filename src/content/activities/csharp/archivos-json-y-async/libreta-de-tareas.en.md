---
course: 'csharp'
lesson: 'archivos-json-y-async'
slug: 'libreta-de-tareas'
title: 'Household task notebook'
description: 'A program that saves tasks to a JSON file, reads them back and prepares reminders asynchronously.'
kind: 'project'
order: 2
lang: 'en'
published: true
estimatedMinutes: 60
objectives:
  - 'Save and load objects as JSON.'
  - 'Use await with the asynchronous File methods.'
  - 'Start several tasks and await them with Task.WhenAll.'
requirements:
  - 'record Chore(string Title, int Minutes, bool Done). The chores are: Water the plants, 10, false; Pay the power bill, 5, true; Call the garage, 15, false.'
  - 'Create the data folder and save the serialized list in data/tasks.json with WriteAllTextAsync, building the path with Path.Combine.'
  - 'Read the file, deserialize it (use an empty list if the result is null) and print how many tasks there are.'
  - 'Print how many are pending and the sum of their minutes.'
  - 'With an async method that awaits Task.Delay, create a reminder for each pending chore and await them with Task.WhenAll.'
  - 'Finally serialize the first chore loaded. The output matches the example exactly.'
exampleOutput: |
  $ dotnet run
  Saved tasks: 3
  Pending: 2 (25 min)
  Reminder: Water the plants
  Reminder: Call the garage
  {"Title":"Water the plants","Minutes":10,"Done":false}
extensionChallenges:
  - 'Catch JsonException and print a message if the file is damaged.'
  - 'Use JsonSerializerOptions with CamelCase and see how the JSON changes.'
deliveryTips:
  - 'WhenAll returns the results in the order of the tasks, even if they finish in another order.'
  - 'Use a console project: there, serializing records works with no extra settings.'
---

## Context

A family writes down household chores and wants to keep them between runs, with reminders for the ones still to do.

## Instructions

1. Create the project and replace `Program.cs` with this skeleton:

   ```csharp
   using System.Text.Json;

   string path = Path.Combine("data", "tasks.json");

   // create the folder, save, read and summarize

   // reminders with Task.WhenAll

   record Chore(string Title, int Minutes, bool Done);
   ```

2. Create the project before editing and run it from its folder:

   ```bash
   dotnet new console -o Notebook
   cd Notebook
   dotnet run
   ```

3. Open `data/tasks.json` and compare its contents with the list.

## Evaluation criteria

- [ ] The output matches the example exactly.
- [ ] The file is written and read with await.
- [ ] Neither .Result nor .Wait() is used.
