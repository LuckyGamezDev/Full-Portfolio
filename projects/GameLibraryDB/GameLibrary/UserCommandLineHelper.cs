using System;
using DatabaseHandler;

namespace UserCommandLineHelper{
    public static class UserCommandLineHelper {
        private static bool shouldRunCommandLine = true;

        public static void CommandLineRunner() {
            PrintConsoleLog("Welcome to Game Library DB!", ConsoleColor.Magenta);

            PrintConsoleLog("Please type a command to start: ", ConsoleColor.Blue);
            while (shouldRunCommandLine) {
                string? commandResponse = Console.ReadLine();

                if (commandResponse == null) {
                    PrintConsoleLog("This is not a valid command, please try again!", ConsoleColor.DarkYellow);
                } else {
                    if (Enum.TryParse<Commands>(commandResponse, true, out Commands parsedCommandResponse)) {
                        switch (parsedCommandResponse) {
                            case Commands.addgame:
                                HandleAddGameFlow();
                                break;
                            case Commands.deletegame:
                                HandleDeleteGameFlow();
                                break;
                            case Commands.editgame:
                                HandleEditGameFlow();
                                break;
                            case Commands.viewgames:
                                DatabaseHandler.DatabaseHandler.PrintDatabaseStructure();
                                break;
                        }
                    }
                }

                PrintConsoleLog("Command: ", ConsoleColor.Blue);
            }
        }

        private static void HandleAddGameFlow() {
            PrintConsoleLog("Please answer the following questions for the game to initialize its information: ", ConsoleColor.Green);

            string? response;
            bool valid = false;

            string gameName;
            while (true) {
                PrintConsoleLog("Game Name: ", ConsoleColor.Gray, null, false);
                response = Console.ReadLine();

                if (response == null || response.Length == 0) {
                    PrintConsoleLog("This is not a valid input, please try again!", ConsoleColor.Red);

                    continue;
                } else {
                    Console.WriteLine("response before being altered: " + response);
                    //response = response.Remove(0, 11); // Remove the "Game Name: " part to only get the user response

                    gameName = response;

                    break;
                }
            }

            int gamePrice = -1;
            while (true) {
                PrintConsoleLog("Game Price: ", ConsoleColor.Gray, null, false);
                response = Console.ReadLine();

                if (response == null || response.Length == 0) {
                    PrintConsoleLog("This is not a valid input, please try again!", ConsoleColor.Red);

                    continue;
                } else {
                    //response = response.Remove(0, 12); // Remove the "Game Price: " part to only get the user response
                    //response = response.Replace(" ", "");

                    if (int.TryParse(response, out gamePrice)) {
                        break;
                    } else {
                        PrintConsoleLog("This is not a valid number! Please try again.", ConsoleColor.Red);

                        continue;
                    }
                }
            }

            string? developerName = null;
            while (true) {
                valid = false;

                PrintConsoleLog("Do you wish to add a developer name to the game details (y/n)? ", ConsoleColor.Gray, null, false);
                response = Console.ReadLine();
                //response = response.Remove(0, 63); // Remove the system log part to only get the user response
                response = response.ToLower();

                if (response == "y") {
                    while (true) {
                        PrintConsoleLog("Game Developer Name: ", ConsoleColor.Gray, null, false);
                        response = Console.ReadLine();

                        if (response == null || response.Length == 0) {
                            PrintConsoleLog("This is not a valid input, please try again!", ConsoleColor.Red);

                            continue;
                        } else {
                            //response = response.Remove(0, 21); // Remove the "Game Developer Name: " part to only get the user response

                            developerName = response;
                            valid = true;

                            break;
                        }
                    }

                    if (valid) {
                        break;
                    }
                } else if (response == "n") {
                    break;
                } else {
                    PrintConsoleLog("This is not a valid answer, please try again!", ConsoleColor.Red);

                    continue;
                }
            }

            List<int> gameCategoriesList = new List<int>() { 0 };
            while (true) {
                PrintConsoleLog("Would you like to add the game to a specific category other than the 'all' category (y/n)? ", ConsoleColor.Gray, null, false);
                response = Console.ReadLine();
                //response = response.Remove(0, 91); // Remove the system log part to only get the user response
                response = response.ToLower();

                if (response == "y") {
                    while (true) {
                        PrintConsoleLog("Please type each category you want to add separated with commas (ex. 1, 2, 3): ", ConsoleColor.Gray);
                        Console.WriteLine();

                        int loopIndex = 0;
                        foreach (string category in Program.gameCategories) {
                            if (loopIndex == 0) {
                                loopIndex++;
                                continue;
                            }

                            PrintConsoleLog(loopIndex + ". " + category, ConsoleColor.Cyan);
                            loopIndex++;
                        }

                        response = Console.ReadLine();

                        if (response == null || response.Length == 0) {
                            PrintConsoleLog("This is not a valid input, please try again!", ConsoleColor.Red);

                            continue;
                        } else {
                            //response = response.Remove(0, 79); // Remove the command log part to only get the user response

                            string[] selectedCategoryIndexesStringArray = response.Split(',');

                            valid = false;
                            foreach (string category in selectedCategoryIndexesStringArray) {
                                if (!int.TryParse(category, out int userAnswerNumber)) {
                                    PrintConsoleLog("One or more of the inputed value(s) are not valid indexes! Please try again.", ConsoleColor.DarkYellow);


                                    // Temporary for testing
                                    Console.WriteLine("Test: This was the input: " + category);
                                    valid = false;

                                    break;
                                } else {
                                    if (userAnswerNumber <= Program.gameCategories.Length) {
                                        valid = true;

                                        gameCategoriesList.Add(userAnswerNumber);

                                        continue;
                                    } else {
                                        PrintConsoleLog("This is not a valid number; it is out of range! Please try again.", ConsoleColor.Red);
                                    }
                                }
                            }


                            if (!valid) {
                                gameCategoriesList = new List<int> { 0 }; // Rest the list to its initial value

                                continue;
                            } else {
                                break;
                            }
                        }
                    }
                } else if (response == "n") {
                    break;
                } else {
                    PrintConsoleLog("This is not a valid answer, please try again!", ConsoleColor.Red);

                    continue;
                }

                if (valid) {
                    break;
                }
            }

            Game createdGame = new Game(gameName, developerName, gamePrice, gameCategoriesList.ToArray());

            DatabaseHandler.DatabaseHandler.AddGame(createdGame);

            DatabaseHandler.DatabaseHandler.PrintDatabaseStructure();

        }

        private static void HandleDeleteGameFlow() {
            PrintConsoleLog("To delete a game, please specify the index of the according game you want to delete: ", ConsoleColor.Blue);
            Console.WriteLine();

            DatabaseHandler.DatabaseHandler.PrintDatabaseStructure();

            Console.WriteLine();
            string? response = Console.ReadLine();

            //
        }

        private static void HandleEditGameFlow() {

        }

        public static void StartCommandLine() {
            shouldRunCommandLine = true;

            CommandLineRunner();
        }

        public static void StopCommandLine() {
            shouldRunCommandLine = false;
        }

        public static void PrintConsoleLog(string logText, ConsoleColor textColor, ConsoleColor? backgroundColor = null, bool writeLine = true) {
            Console.BackgroundColor = backgroundColor == null ? ConsoleColor.Black : (ConsoleColor)backgroundColor;
            Console.ForegroundColor = textColor;

            if (writeLine) {
                Console.WriteLine(logText);
            } else {
                Console.Write(logText);
            }

            Console.ResetColor();
        }

        private enum Commands {
            addgame,
            deletegame,
            viewgames,
            editgame
        }
    }
}