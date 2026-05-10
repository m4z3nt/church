import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Wipe and reseed for idempotency in dev.
  await prisma.order.deleteMany();
  await prisma.icon.deleteMany();
  await prisma.monastery.deleteMany();

  const vatopedi = await prisma.monastery.create({
    data: {
      slug: "vatopedi",
      nameUk: "Ватопедський монастир",
      nameRu: "Ватопедский монастырь",
      nameEn: "Vatopedi Monastery",
      type: "athos",
      location: "Свята Гора Афон, Греція",
      description:
        "Один з найдавніших монастирів Афону. Зберігає чудотворну ікону Богородиці «Всецариця».",
      photo:
        "https://images.unsplash.com/photo-1548625149-720134b7a2bc?w=1200&q=80",
      icons: {
        create: [
          {
            nameUk: "Богородиця «Всецариця» (Пантанасса)",
            nameRu: "Богородица «Всецарица»",
            nameEn: "Virgin Pantanassa",
            feastDay: "31 серпня",
            photo:
              "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=800&q=80",
          },
          {
            nameUk: "Богородиця «Відрада і Утіха»",
            nameRu: "Богородица «Отрада и Утешение»",
            nameEn: "Virgin of Consolation",
            feastDay: "3 лютого",
            photo:
              "https://images.unsplash.com/photo-1518288774672-b94e808873ff?w=800&q=80",
          },
          {
            nameUk: "Святий Великомученик Пантелеймон",
            nameRu: "Великомученик Пантелеимон",
            nameEn: "St. Panteleimon",
            feastDay: "9 серпня",
            photo:
              "https://images.unsplash.com/photo-1520637836862-4d197d17c50a?w=800&q=80",
          },
        ],
      },
    },
  });

  console.log("Seeded monastery:", vatopedi.slug);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
