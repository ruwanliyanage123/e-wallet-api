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
        { slug: "cash", name: "Cash" },
    ];

    for (const c of categories) {
        await prisma.category.upsert({
            where: { slug: c.slug }, // slug is unique
            update: {},
            create: {
                slug: c.slug,
                name: c.name,
            },
        });
    }

    console.log("✅ Categories seeded with cuid IDs");
}

main()
    .catch((e) => {
        console.error("❌ Seed failed:", e);
        process.exit(1);
    })
    .finally(() => prisma.$disconnect());
