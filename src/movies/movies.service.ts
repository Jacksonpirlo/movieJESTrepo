import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, QueryFilter, isValidObjectId } from 'mongoose';
import { Movie, MovieDocument } from './movie.schema';

@Injectable()
export class MoviesService {
  constructor(
    @InjectModel(Movie.name) private movieModel: Model<MovieDocument>,
  ) {}

  async findAll(genre?: string, search?: string, page = 1, limit = 10) {
    const filter: QueryFilter<Movie> = {};

    if (genre) {
      filter.genre = genre.toLowerCase();
    }

    if (search) {
      const q = search.trim();
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { director: { $regex: q, $options: 'i' } },
        { cast: { $regex: q, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;
    const [data, total] = await Promise.all([
      this.movieModel.find(filter).skip(skip).limit(limit).exec(),
      this.movieModel.countDocuments(filter).exec(),
    ]);

    return {
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('ID inválido');
    }
    const movie = await this.movieModel.findById(id).exec();
    if (!movie) throw new NotFoundException('Película no encontrada');
    return { data: movie };
  }

  async findFeatured() {
    const data = await this.movieModel.find({ featured: true }).exec();
    return { data };
  }

  async findTrending() {
    const data = await this.movieModel
      .find({ trending: true })
      .sort({ views: -1 })
      .exec();
    return { data };
  }

  async findTopRated() {
    const data = await this.movieModel
      .find({ topRated: true })
      .sort({ rating: -1 })
      .exec();
    return { data };
  }

  async findGenres() {
    const genres = await this.movieModel.distinct('genre').exec();
    return { data: genres.sort() };
  }
}
