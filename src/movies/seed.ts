import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { readFileSync } from 'fs';
import { join } from 'path';
import { AppModule } from '../app.module';
import { Movie, MovieDocument } from './movie.schema';

async function seed() {
  const logger = new Logger('SeedMovies');
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn', 'log'],
  });

  const movieModel = app.get<Model<MovieDocument>>(getModelToken(Movie.name));

  const filePath = join(process.cwd(), 'src', 'movies', 'data', 'movies.json');
  const raw = readFileSync(filePath, 'utf-8');
  const movies = JSON.parse(raw) as Array<Record<string, unknown>>;

  const docs = movies.map((m) => {
    const copy = { ...m };
    delete copy.id;
    return copy;
  });

  logger.log('Eliminando películas existentes...');
  const deleted = await movieModel.deleteMany({});
  logger.log(`${deleted.deletedCount} documentos eliminados.`);

  logger.log(`Insertando ${docs.length} películas...`);
  await movieModel.insertMany(docs);

  logger.log('Seed completado ✓');
  await app.close();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Error en el seed:', err);
  process.exit(1);
});
