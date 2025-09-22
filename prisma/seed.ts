import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    const categories = [
        { slug: "stocks", name: "Stocks" },
        { slug: "bonds", name: "Bonds" },
        { slug: "etfs", name: "Mutual Funds / ETFs" },
        { slug: "real-estate", name: "Real Estate / REITs" },
        { slug: "commodities", name: "Commodities (Gold/Oil)" },
        { slug: "crypto", name: "Crypto (Bitcoin/Ethereum)" },
        { slug: "cash", name: "Cash & Cash Equivalents" },
    ];

    // Insert categories
    for (const c of categories) {
        await prisma.category.upsert({
            where: { slug: c.slug },
            update: {},
            create: c,
        });
    }

    // Example assets
    const stocks = await prisma.category.findUnique({ where: { slug: "stocks" } });
    const crypto = await prisma.category.findUnique({ where: { slug: "crypto" } });

    if (stocks && crypto) {
        await prisma.asset.createMany({
            data: [
                { name: "Apple Inc.", symbol: "AAPL", categoryId: stocks.id, currency: "USD" },
                { name: "Tesla Inc.", symbol: "TSLA", categoryId: stocks.id, currency: "USD" },
                { name: "Bitcoin", symbol: "BTC", categoryId: crypto.id, currency: "USD" },
                { name: "Ethereum", symbol: "ETH", categoryId: crypto.id, currency: "USD" },
            ],
            skipDuplicates: true,
        });
    }

    console.log("✅ Database seeded.");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
