-- CreateTable
CREATE TABLE "candidates" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "resume_url" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "candidates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "candidate_features" (
    "id" SERIAL NOT NULL,
    "candidate_id" INTEGER NOT NULL,
    "skills_similarity" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "skills" TEXT[],
    "projects_count" INTEGER NOT NULL DEFAULT 0,
    "project_score" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "internships_count" INTEGER NOT NULL DEFAULT 0,
    "cgpa" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "certifications_count" INTEGER NOT NULL DEFAULT 0,
    "github_score" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "experience_months" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "candidate_features_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "recruiter_preferences" (
    "id" SERIAL NOT NULL,
    "recruiter_id" TEXT NOT NULL,
    "skills_weight" DOUBLE PRECISION NOT NULL DEFAULT 0.3,
    "projects_weight" DOUBLE PRECISION NOT NULL DEFAULT 0.2,
    "internships_weight" DOUBLE PRECISION NOT NULL DEFAULT 0.2,
    "cgpa_weight" DOUBLE PRECISION NOT NULL DEFAULT 0.2,
    "certifications_weight" DOUBLE PRECISION NOT NULL DEFAULT 0.1,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "recruiter_preferences_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "candidates_email_key" ON "candidates"("email");

-- CreateIndex
CREATE UNIQUE INDEX "candidate_features_candidate_id_key" ON "candidate_features"("candidate_id");

-- AddForeignKey
ALTER TABLE "candidate_features" ADD CONSTRAINT "candidate_features_candidate_id_fkey" FOREIGN KEY ("candidate_id") REFERENCES "candidates"("id") ON DELETE CASCADE ON UPDATE CASCADE;
