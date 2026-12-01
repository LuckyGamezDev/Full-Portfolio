using Microsoft.Data.Sqlite;

public class Program {
    private const int MAX_TABLE_NAME_LENGTH = 30;

    private readonly string[] gameCategories = { "All Games", "Recently Played", "Categorized" };
    private readonly List<Game> savedGamesList;

    public Program() {
        Initialize();
    }

    private void Initialize() {
        CreateAllTables();
        
        while (true) {

        }
    }

    public static void CreateAndOpenDBConnection(string dataBaseName, out SqliteConnection connection) {
        // Creates a connection to (or creates when it doesn't exist (yet)) a .db file
        connection = new SqliteConnection($"DataSource={dataBaseName}");

        // Open the actual file
        connection.Open();

        // Make sure foreign keys are enabled
        var commandText = "PRAGMA foreign_keys = ON;";
        using var foreignKeysEnabledCommand = connection.CreateCommand();
        foreignKeysEnabledCommand.CommandText = commandText;

        foreignKeysEnabledCommand.ExecuteNonQuery();
    }

    private void CreateAllTables() { // Add all the tables listed in the tableNames array
        CreateAndOpenDBConnection("GameLibary.db", out SqliteConnection connection);

        for (int i = 0; i < gameCategories.Length; i++) {
            var tableName = gameCategories[i];

            if (tableName.Length > MAX_TABLE_NAME_LENGTH) {
                Console.WriteLine("ERROR: Table name should not be longer than 30 characters!");

                return;
            }
            
            using var createTableCommand = connection.CreateCommand();

            string keyType = tableName == gameCategories[0] ? "PRIMARY KEY" : "FOREIGN KEY";
            createTableCommand.CommandText = $"""
            CREATE TABLE IF NOT EXISTS "{tableName}" (
                id INTEGER {keyType},
                name TEXT NOT NULL,
                price INTEGER NOT NULL,
                developer TEXT NOT NULL
            )   
            """;

            createTableCommand.ExecuteNonQuery();
        }
    }

    public void AddGame(Game game) {
        for (int i = 0; i < game.categoriesToAddToArray.Length; i++) {
            string gameCategoryToAddName = gameCategories[game.categoriesToAddToArray[i]];

            Console.WriteLine($"Adding {game.name} to the category: {gameCategoryToAddName}");

            string command = $"""
                INSERT INTO "{gameCategoryToAddName}" (id, name, price, developerName) VALUES (@id, @name, @price, @developerName)
                """;

            CreateAndOpenDBConnection("GameLibary.db", out SqliteConnection connection);

            var sqliteCommand = connection.CreateCommand();
            sqliteCommand.CommandText = command;

            try {
                AddGameValuesAsParametersToDB(game, ref sqliteCommand);
                sqliteCommand.ExecuteNonQuery();

                savedGamesList.Add(game);
            } catch (SqliteException e) {
                Console.WriteLine(e);
            } finally {
                sqliteCommand.Dispose();
            } 
        }    
    }

    public void AddGameToAdditionalCategory(Game game, int categoryIndex) {
        string command = $"""
                INSERT INTO "{gameCategories[categoryIndex]}" (id, name, price, developerName) VALUES (@id, @name, @price, @developerName)
                """;

        CreateAndOpenDBConnection("GameLibary.db", out SqliteConnection connection);

        var sqliteCommand = connection.CreateCommand();
        sqliteCommand.CommandText = command;

        try {
            AddGameValuesAsParametersToDB(game, ref sqliteCommand);

            sqliteCommand.ExecuteNonQuery();

            savedGamesList.Add(game);
        } catch (SqliteException e) {
            Console.WriteLine(e);
        } finally {
            sqliteCommand.Dispose();
        }
    }

    public void AddGameValuesAsParametersToDB(Game game, ref SqliteCommand command) {
        command.Parameters.AddWithValue("@id", game.id);
        command.Parameters.AddWithValue("@name", game.name);
        command.Parameters.AddWithValue("@price", game.price);
        command.Parameters.AddWithValue("@developerName", game.developerName);
    }

    public static void Main(string[] args) {
        new Program();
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

// Time Worked - 1,5 hours

// TODO
// 1. Fix the syntax for the foreign key, since there's something wrong there.
// 2. Add command line commands to actually be able to add games (to categories) and stuff.