-- CreateTable
CREATE TABLE "Blog" (
    "blog_id" TEXT NOT NULL,
    "blog_title" TEXT NOT NULL,
    "blog_short_description" TEXT NOT NULL,
    "blog_content" TEXT NOT NULL,
    "blog_created_by" TEXT NOT NULL,
    "blog_created_profile_url" TEXT NOT NULL,
    "is_public" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Blog_pkey" PRIMARY KEY ("blog_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Blog_blog_title_key" ON "Blog"("blog_title");
