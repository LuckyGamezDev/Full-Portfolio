using Microsoft.Data.Sqlite;
using System.Text.Json;

using DatabaseHandler;
using UserCommandLineHelper;
using System.Runtime.CompilerServices;

public class Program {
    public const int MAX_TABLE_NAME_LENGTH = 30;
    public const string SAVED_GAMES_FILE_PATH = @"Z:\Programming\_programming-future-roadmap\_Github Repository\Full-Documented-Learning-Repository\projects\GameLibraryDB\GameLibrary\data\SaveGames.json";

    public static readonly string[] gameCategories = { "All Games", "Recently Played", "Categorized" };
    public static readonly ObserverableList<Game> savedGamesList = new ObserverableList<Game>();

    private readonly List<Game> defaultGames = new List<Game> { 
        new Game("Uncharted 4", "Naughty Dog", 40, [0, 1]), 
        new Game("Grand Theft Auto V", "Rockstar Games", 20, [0, 2]), 
        new Game("Styx Master of Shadows", "Cyanide Studios", 3, [0, 2 ,1]), 
        new Game("Styx Blades of Greed", "Cyanide Studios", 50, [0, 2, 1]), 
    };

    private bool initializeWithDefaults = true;
    private bool shouldRunCommandLine = true;


    public Program() {
        savedGamesList.OnItemAdded += Program_onGameSavedEvent;
        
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
        if (initializeWithDefaults && !File.Exists(SAVED_GAMES_FILE_PATH)) {
            DatabaseHandler.DatabaseHandler.AddGame(defaultGames);
        }

        DatabaseHandler.DatabaseHandler.PrintDatabaseStructure();

        UserCommandLineHelper.UserCommandLineHelper.StartCommandLine();
    }

    public static void Main(string[] args) {
        new Program();
    }
}

public class ObserverableList<T> : List<T> {
    public event EventHandler OnItemAdded;

    public new void Add(T item) {
        base.Add(item);

        OnItemAdded?.Invoke(this, EventArgs.Empty);
    }
}

public class Game {
    public string name { get; private set; }
    public int price { get; private set; }
    public string? developerName { get; private set; }
    public int[] categoriesToAddToArray { get; private set; } = [];

    public int id { get; private set; }

    public Game(string name, string? developerName, int price, int[] categoriesToAddToArray) {
        this.name = name;
        this.developerName = developerName;
        this.categoriesToAddToArray = categoriesToAddToArray;

        Random random = new Random();
        id = random.Next(10000, 99999); // Generate a random id for this game.
        this.price = price;
    }
}

// Time Worked - 5,5 hours

// TODO
// 1. Add command line commands to actually be able to add games (to categories) and stuff. 👍
// 2. Add the other command line commands.

// What I learned this session: