import { PrismaClient, Prisma, Role } from './generated/client'

import { PrismaPg } from '@prisma/adapter-pg'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

const userData: Prisma.UserCreateInput[] = [
    {
        name: 'Alice',
        email: 'alice@something.com',
        role: Role.ADMIN,
        posts: {
            create: [
                {
                    title: 'How to be admin?',
                    content: 'Being an admin is hard',
                },
            ],
        },
    },
    {
        name: 'Bob',
        email: 'bob@something.com',
        role: Role.USER,
        posts: {
            create: [
                {
                    title: 'How to become an admin?',
                    content: "I'm afraid there's no way yet.",
                },
            ],
        },
    },
]

export async function main() {
    for (const u of userData) {
        await prisma.user.create({ data: u })
    }
}

main()