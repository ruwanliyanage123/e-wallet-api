import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
    const categories = [
        { slug: "stocks", name: "Stocks" },
        { slug: "bonds", name: "Bonds" },
        { slug: "etfs", name: "Mutual Funds / ETFs" },
        { slug: "real-estate", name: "Real Estate / REITs" },
        { slug: "commodities", name: "Commodities" },
        { slug: "crypto", name: "Crypto" },
        { slug: "cash", name: "Cash & Cash Equivalents" },
    ];

    for (const c of categories) {
        await prisma.category.upsert({
            where: { slug: c.slug }, // ✅ use slug, since it's unique
            update: {},              // no updates for now
            create: c,
        });
    }

    console.log("✅ Categories seeded");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
