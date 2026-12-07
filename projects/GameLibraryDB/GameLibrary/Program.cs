using Microsoft.Data.Sqlite;
using System.Text;
using System.Text.Json;

public class Program {
    private const int MAX_TABLE_NAME_LENGTH = 30;
    private const string SAVED_GAMES_FILE_PATH = @"Z:\Programming\_programming-future-roadmap\_Github Repository\Full-Documented-Learning-Repository\projects\GameLibraryDB\GameLibrary\data\SaveGames.json";

    public static readonly string[] gameCategories = { "All Games", "Recently Played", "Categorized" };
    private readonly List<Game> savedGamesList = new List<Game>();

    private readonly List<Game> defaultGames = new List<Game> { 
        new Game("Uncharted 4", "Naughty Dog", 40, [0, 1]), 
        new Game("Grand Theft Auto V", "Rockstar Games", 20, [0, 2]), 
        new Game("Styx Master of Shadows", "Cyanide Studios", 3, [0, 2 ,1]), 
        new Game("Styx Blades of Greed", "Cyanide Studios", 50, [0, 2, 1]), 
    };

    private bool initializeWithDefaults = true;
    private bool shouldRunCommandLine = true;

    private event EventHandler onGameSaved;

    public Program() {
        onGameSaved += Program_onGameSavedEvent;
        
        LoadSavedGames();
        Initialize();
    }

    private void SaveGames() {
        string serializedGameCategoriesJsonString = JsonSerializer.Serialize<List<Game>>(savedGamesList);

        File.WriteAllText(SAVED_GAMES_FILE_PATH, serializedGameCategoriesJsonString);
    }

    private void LoadSavedGames() {
        if (!File.Exists(SAVED_GAMES_FILE_PATH)) {
            Console.WriteLine("No save file found!");

            return;
        }

        byte[] fileBytes = File.ReadAllBytes(SAVED_GAMES_FILE_PATH);

        List<Game>? savedGamesListCopy = JsonSerializer.Deserialize<List<Game>>(fileBytes);

        if (savedGamesListCopy != null) {
            foreach (var game in savedGamesListCopy) { // Add each game individually since the original list is readonly (and I want to keep it that way)
                savedGamesList.Add(game);
            }
        } else {
            throw new Exception("Saved games file was null eventhough the file exists!");            
        }
    }

    private void Program_onGameSavedEvent(object? sender, EventArgs e) { // Used to save the saved games list to a (binary) file
        SaveGames();
    }

    private void Initialize() {
        CreateAllTables();

        if (initializeWithDefaults && !File.Exists(SAVED_GAMES_FILE_PATH)) {
            AddGame(defaultGames);
        }

        PrintDatabaseStructure();

        while (true) {

        }
    }

    public static void PrintDatabaseStructure() 
        { // THX ChatGPT
        using var connection = CreateAndOpenDBConnection("GameLibary.db");

        // Retrieve all tables
        using var tableCommand = connection.CreateCommand();
        tableCommand.CommandText = """
        SELECT name
        FROM sqlite_master
        WHERE type = 'table';
    """;

        using var tableReader = tableCommand.ExecuteReader();

        while (tableReader.Read()) {
            string tableName = tableReader.GetString(0);

            Console.WriteLine($"\nTABLE: {tableName}");
            Console.WriteLine("-----------------------------");

            // Retrieve columns belonging to this table
            using var columnCommand = connection.CreateCommand();
            columnCommand.CommandText =
                $"PRAGMA table_info(\"{tableName.Replace("\"", "\"\"")}\");";

            using var columnReader = columnCommand.ExecuteReader();

            while (columnReader.Read()) {
                string columnName = columnReader.GetString(1);
                string columnType = columnReader.GetString(2);

                bool isNotNull = columnReader.GetBoolean(3);
                bool isPrimaryKey = columnReader.GetBoolean(5);

                Console.WriteLine(
                    $"  {columnName} | {columnType} | " +
                    $"NOT NULL: {isNotNull} | PRIMARY KEY: {isPrimaryKey}"
                );
            }

            // Retrieve actual table data
            Console.WriteLine("\nDATA:");
            Console.WriteLine("-----------------------------");

            using var dataCommand = connection.CreateCommand();
            dataCommand.CommandText =
                $"SELECT * FROM \"{tableName.Replace("\"", "\"\"")}\";";

            using var dataReader = dataCommand.ExecuteReader();

            while (dataReader.Read()) {
                for (int i = 0; i < dataReader.FieldCount; i++) {
                    string columnName = dataReader.GetName(i);
                    object value = dataReader.IsDBNull(i)
                        ? "NULL"
                        : dataReader.GetValue(i);

                    Console.WriteLine($"  {columnName}: {value}");
                }

                Console.WriteLine();
            }
        }
    }

    public static SqliteConnection CreateAndOpenDBConnection(string dataBaseName) {
        // Creates a connection to (or creates when it doesn't exist (yet)) a .db file
        var connection = new SqliteConnection($"DataSource={dataBaseName}");

        // Open the actual file
        connection.Open();

        // Make sure foreign keys are enabled
        var commandText = "PRAGMA foreign_keys = ON;";
        using var foreignKeysEnabledCommand = connection.CreateCommand();
        foreignKeysEnabledCommand.CommandText = commandText;

        foreignKeysEnabledCommand.ExecuteNonQuery();

        return connection;
    }

    private void CreateAllTables() { // Add all the tables listed in the tableNames array
        var connection = CreateAndOpenDBConnection("GameLibary.db");
        using (connection) {
            for (int i = 0; i < gameCategories.Length; i++) {
            var tableName = gameCategories[i];

            if (tableName.Length > MAX_TABLE_NAME_LENGTH) {
                Console.WriteLine("ERROR: Table name should not be longer than 30 characters!");

                return;
            }
                using var createTableCommand = connection.CreateCommand();

                bool isPrimaryCategory = tableName == gameCategories[0];

                if (isPrimaryCategory) {
                    createTableCommand.CommandText = $"""
                        CREATE TABLE IF NOT EXISTS "{tableName}" (
                            game_id INTEGER PRIMARY KEY,
                            name TEXT NOT NULL,
                            price INTEGER,
                            developer TEXT
                        )   
                    """;
                } else {
                    createTableCommand.CommandText = $"""
                        CREATE TABLE IF NOT EXISTS "{tableName}" (
                            game_id INTEGER NOT NULL,
                            FOREIGN KEY(game_id) REFERENCES "{gameCategories[0]}"(game_id)
                        )   
                    """;
                }

                createTableCommand.ExecuteNonQuery();
            }
        }
    }

    public void AddGame(Game game) {
        for (int i = 0; i < game.categoriesToAddToArray.Length; i++) {
            string gameCategoryToAddName = gameCategories[game.categoriesToAddToArray[i]];

            Console.WriteLine($"Adding {game.name} to the category: {gameCategoryToAddName}");

            string command;
            if (gameCategoryToAddName == gameCategories[0]) {
                command = $"""
                    INSERT INTO "{gameCategoryToAddName}" (game_id, name, price, developer) VALUES (@id, @name, @price, @developerName)
                """;
            } else {
                command = $"""
                    INSERT INTO "{gameCategoryToAddName}" (game_id) VALUES (@id)
                """;
            }

            var connection = CreateAndOpenDBConnection("GameLibary.db");

            var sqliteCommand = connection.CreateCommand();
            sqliteCommand.CommandText = command;

            try {
                AddGameValuesAsParametersToDBCommand(game, ref sqliteCommand, gameCategoryToAddName != gameCategories[0]);
                sqliteCommand.ExecuteNonQuery();

                if (!savedGamesList.Contains(game)) {
                    savedGamesList.Add(game);

                    onGameSaved?.Invoke(this, EventArgs.Empty);
                }
            } catch (SqliteException e) {
                Console.WriteLine(e);
            } finally {
                sqliteCommand.Dispose();
            }
        }
    }

    public void AddGame(IEnumerable<Game> gameEnumerable) {
        foreach (var game in gameEnumerable) {
            for (int i = 0; i < game.categoriesToAddToArray.Length; i++) {
                string gameCategoryToAddName = gameCategories[game.categoriesToAddToArray[i]];

                Console.WriteLine($"Adding {game.name} to the category: {gameCategoryToAddName}");

                string command;
                if (gameCategoryToAddName == gameCategories[0]) {
                    command = $"""
                INSERT INTO "{gameCategoryToAddName}" (game_id, name, price, developer) VALUES (@id, @name, @price, @developerName)
                """;
                } else {
                    command = $"""
                        INSERT INTO "{gameCategoryToAddName}" (game_id) VALUES (@id)
                    """;
                }


                var connection = CreateAndOpenDBConnection("GameLibary.db");

                var sqliteCommand = connection.CreateCommand();
                sqliteCommand.CommandText = command;

                try {
                    AddGameValuesAsParametersToDBCommand(game, ref sqliteCommand, gameCategoryToAddName != gameCategories[0]);
                    sqliteCommand.ExecuteNonQuery();

                    if (!savedGamesList.Contains(game)) {
                        savedGamesList.Add(game);

                        onGameSaved?.Invoke(this, EventArgs.Empty);
                    }
                } catch (SqliteException e) {
                    Console.WriteLine(e);
                } finally {
                    sqliteCommand.Dispose();
                }
            }
        }    
    }

    public void AddGameToAdditionalCategory(Game game, int categoryIndex) {
        string command;
        if (categoryIndex == 0) {
            command = $"""
                INSERT INTO "{gameCategories[categoryIndex]}" (game_id, name, price, developer) VALUES (@id, @name, @price, @developerName)
            """;
        } else {
            command = $"""
                INSERT INTO "{gameCategories[categoryIndex]}" (game_id) VALUES (@id)
            """;
        }
        var connection = CreateAndOpenDBConnection("GameLibary.db");

        var sqliteCommand = connection.CreateCommand();
        sqliteCommand.CommandText = command;

        try {
            AddGameValuesAsParametersToDBCommand(game, ref sqliteCommand);

            sqliteCommand.ExecuteNonQuery();

            if (!savedGamesList.Contains(game)) {
                savedGamesList.Add(game);

                onGameSaved?.Invoke(this, EventArgs.Empty);
            }
        } catch (SqliteException e) {
            Console.WriteLine(e);
        } finally {
            sqliteCommand.Dispose();
        }
    }

    public void AddGameValuesAsParametersToDBCommand(Game game, ref SqliteCommand command, bool onlyId = false) {
        if (onlyId) {
            command.Parameters.AddWithValue("@id", game.id);

            return;
        }

        command.Parameters.AddWithValue("@id", game.id);
        command.Parameters.AddWithValue("@name", game.name);
        command.Parameters.AddWithValue("@price", game.price);
        command.Parameters.AddWithValue("@developerName", game.developerName);

        //Console.WriteLine("Here are the game info values:");

        //Console.WriteLine(game.id);
        //Console.WriteLine(game.name);
        //Console.WriteLine(game.price);
        //Console.WriteLine(game.developerName);
    }

    public static void Main(string[] args) {
        new Program();
    }
}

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
                            Program.PrintDatabaseStructure();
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

        string gameName;
        while (true) {
            PrintConsoleLog("Game Name: ", ConsoleColor.Gray, null, false);
            response = Console.ReadLine();

            if (response == null || response.Length == 0) {
                PrintConsoleLog("This is not a valid input, please try again!", ConsoleColor.Red);

                continue;
            } else {
                response = response.Remove(0, 11); // Remove the "Game Name: " part to only get the user response

                gameName = response;

                break;
            }
        }

        int gamePrice;
        while (true) {
            PrintConsoleLog("Game Price: ", ConsoleColor.Gray, null, false);
            response = Console.ReadLine();

            if (response == null || response.Length == 0) {
                PrintConsoleLog("This is not a valid input, please try again!", ConsoleColor.Red);

                continue;
            } else {
                response = response.Remove(0, 12); // Remove the "Game Price: " part to only get the user response
                response = response.Replace(" ", "");

                if (int.TryParse(response, out gamePrice)) {
                    break;
                } else {
                    PrintConsoleLog("This is not a valid number! Please try again.", ConsoleColor.Red);

                    continue;
                }
            }
        }

        string? developerName;
        while (true) {
            PrintConsoleLog("Do you wish to add a developer name to the game details (y/n)? ", ConsoleColor.Gray, null, false);
            response = Console.ReadLine();
            response = response.Remove(0, 63); // Remove the system log part to only get the user response
            response = response.ToLower();

            if (response == "y") {
                while (true) {
                    PrintConsoleLog("Game Developer Name: ", ConsoleColor.Gray, null, false);
                    response = Console.ReadLine();

                    if (response == null || response.Length == 0) {
                        PrintConsoleLog("This is not a valid input, please try again!", ConsoleColor.Red);

                        continue;
                    } else {
                        response = response.Remove(0, 21); // Remove the "Game Developer Name: " part to only get the user response

                        developerName = response;
                    }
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
            response = response.Remove(0, 91); // Remove the system log part to only get the user response
            response = response.ToLower();

            if (response == "y") {
                while (true) {
                    PrintConsoleLog("Please type each category you want to add separated with commas (ex. 1, 2, 3): ", ConsoleColor.Gray);

                    foreach (string category in Program.gameCategories) {
                        PrintConsoleLog(category, ConsoleColor.Cyan);
                    }

                    response = Console.ReadLine();

                    if (response == null || response.Length == 0) {
                        PrintConsoleLog("This is not a valid input, please try again!", ConsoleColor.Red);

                        continue;
                    } else {
                        response = response.Remove(0, 79); // Remove the command log part to only get the user response

                        string[] selectedCategoryNamesArray = response.Split(',');

                        foreach (string category in selectedCategoryNamesArray) {
                            // Continue here....
                        }

                        developerName = response;
                    }
                }
            } else if (response == "n") {
                break;
            } else {
                PrintConsoleLog("This is not a valid answer, please try again!", ConsoleColor.Red);

                continue;
            }
        }
    }

    private static void HandleDeleteGameFlow() {

    }

    private static void HandleEditGameFlow() {

    }

    public static void StartCommandLine() {
        shouldRunCommandLine = true;
    }

    public static void StopCommandLine() {
        shouldRunCommandLine = false;
    }

    public static void PrintConsoleLog(string logText, ConsoleColor textColor, ConsoleColor? backgroundColor = null, bool writeLine = true) {
        Console.BackgroundColor = backgroundColor == null ? (ConsoleColor)backgroundColor : ConsoleColor.Black;
        Console.ForegroundColor = textColor;

        if (writeLine) {
            Console.WriteLine(textColor);
        } else {
            Console.Write(textColor);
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

public class Game {
    public string name { get; private set; }
    public int price { get; private set; }
    public string developerName { get; private set; }
    public int[] categoriesToAddToArray { get; private set; } = [];

    public int id { get; private set; }

    public Game(string name, string developerName, int price, int[] categoriesToAddToArray) {
        this.name = name;
        this.developerName = developerName;
        this.categoriesToAddToArray = categoriesToAddToArray;

        Random random = new Random();
        id = random.Next(10000, 99999); // Generate a random id for this game.
        this.price = price;
    }
}

// Time Worked - 4,5 hours

// TODO
// 1. Fix the syntax for the foreign key, since there's something wrong there. 👍
// 2. Add command line commands to actually be able to add games (to categories) and stuff. ⌛

// What I learned this session: