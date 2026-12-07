CREATE TABLE "notas" (
	"id" serial PRIMARY KEY,
	"titulo" varchar(200) NOT NULL,
	"contenido" text NOT NULL,
	"creada_en" timestamp DEFAULT now() NOT NULL,
	"archivada" boolean DEFAULT false NOT NULL
);
