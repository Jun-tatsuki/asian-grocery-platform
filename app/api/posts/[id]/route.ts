import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Extracts Cloudinary public_id from a URL
// e.g. https://res.cloudinary.com/xxx/image/upload/v123/asian-grocery-hub/abc.jpg
//   -> asian-grocery-hub/abc
function extractPublicId(url: string): string | null {
  const match = url.match(/\/upload\/(?:v\d+\/)?(.+)\.[^.]+$/);
  return match ? match[1] : null;
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session || (session.user as any).role !== "OWNER") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;

  const post = await prisma.post.findUnique({ where: { id }, select: { imageUrls: true } });

  if (post?.imageUrls.length) {
    const publicIds = post.imageUrls.map(extractPublicId).filter((pid): pid is string => pid !== null);
    if (publicIds.length) {
      await cloudinary.api.delete_resources(publicIds);
    }
  }

  await prisma.post.delete({ where: { id } });

  return NextResponse.json({ message: "Post deleted" });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session || (session.user as any).role !== "OWNER") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const { title, description, type } = await request.json();

  const post = await prisma.post.update({
    where: { id },
    data: { title, description, type },
  });

  return NextResponse.json(post);
}
