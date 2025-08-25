import { prisma } from "./prisma";
export async function getFlocks() { return prisma.flock.findMany({ orderBy: { createdAt: "desc" } }); }
