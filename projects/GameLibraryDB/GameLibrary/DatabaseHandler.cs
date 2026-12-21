using Microsoft.Data.Sqlite;
using System;

namespace DatabaseHandler {
    public static class DatabaseHandler {
        static DatabaseHandler() {
            CreateAllTables();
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

        private static void CreateAllTables() { // Add all the tables listed in the tableNames array
            var connection = CreateAndOpenDBConnection("GameLibary.db");
            using (connection) {
                for (int i = 0; i < Program.gameCategories.Length; i++) {
                    var tableName = Program.gameCategories[i];

                    if (tableName.Length > Program.MAX_TABLE_NAME_LENGTH) {
                        Console.WriteLine("ERROR: Table name should not be longer than 30 characters!");

                        return;
                    }
                    using var createTableCommand = connection.CreateCommand();

                    bool isPrimaryCategory = tableName == Program.gameCategories[0];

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
                            FOREIGN KEY(game_id) REFERENCES "{Program.gameCategories[0]}"(game_id)
                        )   
                    """;
                    }

                    createTableCommand.ExecuteNonQuery();
                }
            }
        }

        public static void AddGame(Game game) {
            for (int i = 0; i < game.categoriesToAddToArray.Length; i++) {
                string gameCategoryToAddName = Program.gameCategories[game.categoriesToAddToArray[i]];

                Console.WriteLine($"Adding {game.name} to the category: {gameCategoryToAddName}");

                string command;
                if (gameCategoryToAddName == Program.gameCategories[0]) {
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
                    AddGameValuesAsParametersToDBCommand(game, ref sqliteCommand, gameCategoryToAddName != Program.gameCategories[0]);
                    sqliteCommand.ExecuteNonQuery();

                    if (!Program.savedGamesList.Contains(game)) {
                        Program.savedGamesList.Add(game);
                    }
                } catch (SqliteException e) {
                    Console.WriteLine(e);
                } finally {
                    sqliteCommand.Dispose();
                }
            }
        }

        public static void AddGame(IEnumerable<Game> gameEnumerable) {
            foreach (var game in gameEnumerable) {
                for (int i = 0; i < game.categoriesToAddToArray.Length; i++) {
                    string gameCategoryToAddName = Program.gameCategories[game.categoriesToAddToArray[i]];

                    Console.WriteLine($"Adding {game.name} to the category: {gameCategoryToAddName}");

                    string command;
                    if (gameCategoryToAddName == Program.gameCategories[0]) {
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
                        AddGameValuesAsParametersToDBCommand(game, ref sqliteCommand, gameCategoryToAddName != Program.gameCategories[0]);
                        sqliteCommand.ExecuteNonQuery();

                        if (!Program.savedGamesList.Contains(game)) {
                            Program.savedGamesList.Add(game);
                        }
                    } catch (SqliteException e) {
                        Console.WriteLine(e);
                    } finally {
                        sqliteCommand.Dispose();
                    }
                }
            }
        }

        public static void AddGameToAdditionalCategory(Game game, int categoryIndex) {
            string command;
            if (categoryIndex == 0) {
                command = $"""
                INSERT INTO "{Program.gameCategories[categoryIndex]}" (game_id, name, price, developer) VALUES (@id, @name, @price, @developerName)
            """;
            } else {
                command = $"""
                INSERT INTO "{Program.gameCategories[categoryIndex]}" (game_id) VALUES (@id)
            """;
            }
            var connection = CreateAndOpenDBConnection("GameLibary.db");

            var sqliteCommand = connection.CreateCommand();
            sqliteCommand.CommandText = command;

            try {
                AddGameValuesAsParametersToDBCommand(game, ref sqliteCommand);

                sqliteCommand.ExecuteNonQuery();

                if (!Program.savedGamesList.Contains(game)) {
                    Program.savedGamesList.Add(game);
                }
            } catch (SqliteException e) {
                Console.WriteLine(e);
            } finally {
                sqliteCommand.Dispose();
            }
        }

        public static void AddGameValuesAsParametersToDBCommand(Game game, ref SqliteCommand command, bool onlyId = false) {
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

        public static void PrintDatabaseStructure() { // THX ChatGPT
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
    }
}