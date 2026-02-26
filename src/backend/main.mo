import Text "mo:core/Text";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Iter "mo:core/Iter";

actor {
  type Song = {
    id : Text;
    title : Text;
    artist : Text;
    album : Text;
    genre : Text;
    mood : Text;
    coverUrl : Text;
    audioUrl : Text;
    duration : Nat;
    year : Nat;
  };

  module Song {
    public func compare(song1 : Song, song2 : Song) : Order.Order {
      Text.compare(song1.id, song2.id);
    }
  };

  let songArray : [Song] = [
    // Chill Songs
    {
      id = "1";
      title = "Ocean Breeze";
      artist = "Calm Collective";
      album = "Chill Vibes";
      genre = "Electronic";
      mood = "Chill";
      coverUrl = "https://picsum.photos/200/300?random=1";
      audioUrl = "https://freemusicarchive.org/track/ocean-breeze-12345/download/";
      duration = 215;
      year = 2021;
    },
    {
      id = "2";
      title = "Late Night Drive";
      artist = "Smooth Operators";
      album = "Midnight Vibes";
      genre = "Jazz";
      mood = "Chill";
      coverUrl = "https://picsum.photos/200/300?random=2";
      audioUrl = "https://freemusicarchive.org/track/late-night-drive-12346/download/";
      duration = 180;
      year = 2022;
    },
    {
      id = "3";
      title = "Sunset Dreams";
      artist = "The Dreamers";
      album = "Chillout Sessions";
      genre = "Ambient";
      mood = "Chill";
      coverUrl = "https://picsum.photos/200/300?random=3";
      audioUrl = "https://freemusicarchive.org/track/sunset-dreams-12347/download/";
      duration = 240;
      year = 2020;
    },
    // Energetic Songs
    {
      id = "4";
      title = "Pump It Up";
      artist = "Energy Squad";
      album = "Workout Hits";
      genre = "Pop";
      mood = "Energetic";
      coverUrl = "https://picsum.photos/200/300?random=4";
      audioUrl = "https://freemusicarchive.org/track/pump-it-up-12348/download/";
      duration = 195;
      year = 2019;
    },
    {
      id = "5";
      title = "Run Faster";
      artist = "Speedsters";
      album = "Fitness Beats";
      genre = "Electronic";
      mood = "Energetic";
      coverUrl = "https://picsum.photos/200/300?random=5";
      audioUrl = "https://freemusicarchive.org/track/run-faster-12349/download/";
      duration = 210;
      year = 2021;
    },
    {
      id = "6";
      title = "Morning Boost";
      artist = "Wake Up Crew";
      album = "Morning Motivation";
      genre = "Rock";
      mood = "Energetic";
      coverUrl = "https://picsum.photos/200/300?random=6";
      audioUrl = "https://freemusicarchive.org/track/morning-boost-12350/download/";
      duration = 225;
      year = 2018;
    },
    // Focus Songs
    {
      id = "7";
      title = "Deep Concentration";
      artist = "Focus Masters";
      album = "Study Time";
      genre = "Classical";
      mood = "Focus";
      coverUrl = "https://picsum.photos/200/300?random=7";
      audioUrl = "https://freemusicarchive.org/track/deep-concentration-12351/download/";
      duration = 300;
      year = 2021;
    },
    {
      id = "8";
      title = "Zen Zone";
      artist = "Peaceful Minds";
      album = "Focus Flow";
      genre = "Ambient";
      mood = "Focus";
      coverUrl = "https://picsum.photos/200/300?random=8";
      audioUrl = "https://freemusicarchive.org/track/zen-zone-12352/download/";
      duration = 285;
      year = 2020;
    },
    {
      id = "9";
      title = "Coding Grooves";
      artist = "Tech Beats";
      album = "Work Flow";
      genre = "Electronic";
      mood = "Focus";
      coverUrl = "https://picsum.photos/200/300?random=9";
      audioUrl = "https://freemusicarchive.org/track/coding-grooves-12353/download/";
      duration = 260;
      year = 2019;
    },
    // Happy Songs
    {
      id = "10";
      title = "Smile On";
      artist = "Happy Tunes";
      album = "Good Vibes";
      genre = "Pop";
      mood = "Happy";
      coverUrl = "https://picsum.photos/200/300?random=10";
      audioUrl = "https://freemusicarchive.org/track/smile-on-12354/download/";
      duration = 200;
      year = 2021;
    },
    {
      id = "11";
      title = "Sunny Day";
      artist = "The Bright Sides";
      album = "Feel Good";
      genre = "Rock";
      mood = "Happy";
      coverUrl = "https://picsum.photos/200/300?random=11";
      audioUrl = "https://freemusicarchive.org/track/sunny-day-12355/download/";
      duration = 195;
      year = 2020;
    },
    {
      id = "12";
      title = "Joyful Journey";
      artist = "The Explorers";
      album = "Adventure Tunes";
      genre = "Folk";
      mood = "Happy";
      coverUrl = "https://picsum.photos/200/300?random=12";
      audioUrl = "https://freemusicarchive.org/track/joyful-journey-12356/download/";
      duration = 230;
      year = 2018;
    },
    // Sad Songs
    {
      id = "13";
      title = "Rainy Afternoon";
      artist = "Melancholy Melodies";
      album = "Quiet Moments";
      genre = "Classical";
      mood = "Sad";
      coverUrl = "https://picsum.photos/200/300?random=13";
      audioUrl = "https://freemusicarchive.org/track/rainy-afternoon-12357/download/";
      duration = 225;
      year = 2019;
    },
    {
      id = "14";
      title = "Fading Memories";
      artist = "Lost Voices";
      album = "Sad Reflections";
      genre = "Blues";
      mood = "Sad";
      coverUrl = "https://picsum.photos/200/300?random=14";
      audioUrl = "https://freemusicarchive.org/track/fading-memories-12358/download/";
      duration = 240;
      year = 2021;
    },
    {
      id = "15";
      title = "Broken Heart";
      artist = "Blue Notes";
      album = "Sad Songs";
      genre = "Jazz";
      mood = "Sad";
      coverUrl = "https://picsum.photos/200/300?random=15";
      audioUrl = "https://freemusicarchive.org/track/broken-heart-12359/download/";
      duration = 210;
      year = 2020;
    },
    // Party Songs
    {
      id = "16";
      title = "Dance Floor";
      artist = "Party Starters";
      album = "Party Time";
      genre = "Electronic";
      mood = "Party";
      coverUrl = "https://picsum.photos/200/300?random=16";
      audioUrl = "https://freemusicarchive.org/track/dance-floor-12360/download/";
      duration = 185;
      year = 2019;
    },
    {
      id = "17";
      title = "Turn It Up";
      artist = "The Beatmakers";
      album = "Night Out";
      genre = "Pop";
      mood = "Party";
      coverUrl = "https://picsum.photos/200/300?random=17";
      audioUrl = "https://freemusicarchive.org/track/turn-it-up-12361/download/";
      duration = 205;
      year = 2021;
    },
    {
      id = "18";
      title = "Celebrate";
      artist = "Good Times Band";
      album = "Celebration";
      genre = "Rock";
      mood = "Party";
      coverUrl = "https://picsum.photos/200/300?random=18";
      audioUrl = "https://freemusicarchive.org/track/celebrate-12362/download/";
      duration = 220;
      year = 2020;
    },
    // Additional Songs
    {
      id = "19";
      title = "Morning Light";
      artist = "Bright Beginnings";
      album = "Wake Up";
      genre = "Folk";
      mood = "Happy";
      coverUrl = "https://picsum.photos/200/300?random=19";
      audioUrl = "https://freemusicarchive.org/track/morning-light-12363/download/";
      duration = 210;
      year = 2022;
    },
    {
      id = "20";
      title = "Chasing Dreams";
      artist = "The Dreamers";
      album = "Motivation";
      genre = "Pop";
      mood = "Energetic";
      coverUrl = "https://picsum.photos/200/300?random=20";
      audioUrl = "https://freemusicarchive.org/track/chasing-dreams-12364/download/";
      duration = 230;
      year = 2021;
    },
  ];

  public query ({ caller }) func getAllSongs() : async [Song] {
    songArray.sort();
  };

  public query ({ caller }) func getSongsByMood(mood : Text) : async [Song] {
    let filtered = songArray.values().filter(
      func(song) {
        song.mood.toLower().contains(#text(mood.toLower()));
      }
    );
    filtered.toArray().sort();
  };

  public query ({ caller }) func getSongsByGenre(genre : Text) : async [Song] {
    let filtered = songArray.values().filter(
      func(song) {
        song.genre.toLower().contains(#text(genre.toLower()));
      }
    );
    filtered.toArray().sort();
  };

  public query ({ caller }) func getSong(id : Text) : async ?Song {
    songArray.values().find(
      func(song) {
        song.id == id;
      }
    );
  };

  public query ({ caller }) func getFeaturedSongs() : async [Song] {
    let numFeatured : Nat = 6;
    let totalSongs = songArray.size();

    // If there are fewer songs than desired, return all songs
    if (totalSongs <= numFeatured) {
      return songArray.sort();
    };

    let featured : [Song] = songArray.sliceToArray(0, numFeatured);
    featured.sort();
  };
};
