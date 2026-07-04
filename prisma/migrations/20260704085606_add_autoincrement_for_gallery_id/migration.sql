-- AlterTable
CREATE SEQUENCE gallery_id_seq;
ALTER TABLE "Gallery" ALTER COLUMN "id" SET DEFAULT nextval('gallery_id_seq');
ALTER SEQUENCE gallery_id_seq OWNED BY "Gallery"."id";
