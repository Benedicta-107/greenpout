import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";
export async function GET() { const flocks = await prisma.flock.findMany({ orderBy: { createdAt: "desc" } }); return NextResponse.json(flocks); }
export async function POST(req: NextRequest) {
  const data = await req.json();
  const created = await prisma.flock.create({ data: { name: data.name, breed: data.breed, startDate: new Date(data.startDate), initialCount: Number(data.initialCount) || 0 } });
  return NextResponse.json(created, { status: 201 });
}
