const genreNames = {
  12: "Macera",
  14: "Fantastik",
  16: "Animasyon",
  18: "Dram",
  27: "Korku",
  28: "Aksiyon",
  35: "Komedi",
  36: "Tarih",
  37: "Vahşi Batı",
  53: "Gerilim",
  80: "Suç",
  99: "Belgesel",
  9648: "Gizem",
  10402: "Müzik",
  10749: "Romantik",
  10751: "Aile",
  10752: "Savaş",
  10770: "TV filmi",
  878: "Bilim kurgu",
};

function getTurkeyDate() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Istanbul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function toUpcomingMovie(movie) {
  const title = movie.title || movie.original_title;
  const genres = (movie.genre_ids || []).map((id) => genreNames[id]).filter(Boolean);
  const releaseDate = movie.release_date;
  const date = new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${releaseDate}T00:00:00Z`)).toLocaleUpperCase("tr-TR");

  return {
    releaseDate,
    date,
    year: releaseDate.slice(0, 4),
    title,
    originalTitle: movie.original_title || title,
    detail: genres.length ? genres.join(" · ") : "Tür bilgisi yok",
    genres: genres.length ? genres : ["Tür bilgisi yok"],
    platform: "Sinema",
    summary: movie.overview || "Bu film için özet bilgisi henüz eklenmedi.",
    format: "Sinema",
    duration: "Süre bilgisi açıklanmadı",
    popularity: Number.isFinite(movie.popularity) ? movie.popularity : 0,
  };
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "TMDB_API_KEY is not configured." });
  }

  try {
    const pages = await Promise.all([1, 2, 3].map(async (page) => {
      const query = new URLSearchParams({
        api_key: apiKey,
        language: "tr-TR",
        region: "TR",
        page: String(page),
      });
      const response = await fetch(`https://api.themoviedb.org/3/movie/upcoming?${query}`);
      if (!response.ok) throw new Error(`TMDB returned ${response.status}.`);
      return response.json();
    }));

    const today = getTurkeyDate();
    const uniqueMovies = new Map();
    for (const page of pages) {
      for (const movie of page.results || []) {
        if (
          movie.id &&
          !movie.adult &&
          (movie.title || movie.original_title) &&
          /^\d{4}-\d{2}-\d{2}$/.test(movie.release_date || "") &&
          movie.release_date >= today
        ) {
          uniqueMovies.set(movie.id, movie);
        }
      }
    }

    const movies = [...uniqueMovies.values()]
      .sort((a, b) => (b.popularity || 0) - (a.popularity || 0) || a.release_date.localeCompare(b.release_date))
      .slice(0, 40)
      .map(toUpcomingMovie);

    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=21600");
    return res.status(200).json({ movies });
  } catch (error) {
    console.error("TMDB upcoming request failed:", error);
    return res.status(502).json({ error: "Could not load upcoming movies." });
  }
};
