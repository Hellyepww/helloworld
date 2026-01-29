export type CoinRow = {
  id: string;
  name: string;
  symbol: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  price_change_percentage_24h: number | null;
  total_volume: number;
};

const TOP_50_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false&price_change_percentage=24h";

export async function getTop50Coins(): Promise<{
  coins: CoinRow[];
  source: string;
}> {
  try {
    const res = await fetch(TOP_50_URL, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error(`Bad response: ${res.status}`);
    const data = (await res.json()) as CoinRow[];
    if (!Array.isArray(data) || data.length === 0) throw new Error("Empty data");
    return { coins: data, source: "CoinGecko (live)" };
  } catch {
    // Minimal fallback to keep the UI functional if API rate-limits or is down.
    const fallback: CoinRow[] = [
      {
        id: "bitcoin",
        name: "Bitcoin",
        symbol: "btc",
        image: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
        current_price: 0,
        market_cap: 0,
        market_cap_rank: 1,
        price_change_percentage_24h: null,
        total_volume: 0,
      },
      {
        id: "ethereum",
        name: "Ethereum",
        symbol: "eth",
        image:
          "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
        current_price: 0,
        market_cap: 0,
        market_cap_rank: 2,
        price_change_percentage_24h: null,
        total_volume: 0,
      },
      {
        id: "tether",
        name: "Tether",
        symbol: "usdt",
        image: "https://assets.coingecko.com/coins/images/325/large/Tether.png",
        current_price: 0,
        market_cap: 0,
        market_cap_rank: 3,
        price_change_percentage_24h: null,
        total_volume: 0,
      },
    ];
    return { coins: fallback, source: "Fallback (offline)" };
  }
}

