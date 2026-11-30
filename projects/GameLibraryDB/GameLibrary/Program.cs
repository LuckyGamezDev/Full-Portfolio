using Microsoft.Data.Sqlite;

public class Program {
    private const int MAX_TABLE_NAME_LENGTH = 30;

    private readonly string[] tableNames = { "All Games", "Recently Played", "Categorized" };

    public Program() {
        Initialize();
    }

    private void Initialize() {
        CreateAllTables();
        PrintDatabase();

        while (true) {

        }
    }

    private void CreateAllTables() { // Add all the tables listed in the tableNames array
        // Creates a connection to (or creates when it doesn't exist (yet)) a .db file
        using var connection = new SqliteConnection("DataSource=GameLibrary.db");

        // Open the actual file
        connection.Open();

        for (int i = 0; i < tableNames.Length; i++) {
            var tableName = tableNames[i];

            if (tableName.Length > MAX_TABLE_NAME_LENGTH) {
                Console.WriteLine("ERROR: Table name should not be longer than 30 characters!");

                return;
            }
            
            var create = connection.CreateCommand();
            create.CommandText = $"""
            CREATE TABLE IF NOT EXISTS "{tableName}" (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                price INTEGER NOT NULL,
                developer TEXT NOT NULL
            )   
            """;

            create.ExecuteNonQuery();
        }
    }

    public static void Main(string[] args) {
        new Program();
    }
}

// Time Worked - 30 minutes (really 1 hour, but I did absolutely nothing, so I don't have a choice but to narrow it down to 30 mins)