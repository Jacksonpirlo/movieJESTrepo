import { Controller, Get, Param, Query } from '@nestjs/common';
import { MoviesService } from './movies.service';

@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Get()
  findAll(
    @Query('genre') genre?: string,
    @Query('search') search?: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.moviesService.findAll(
      genre,
      search,
      Number(page),
      Number(limit),
    );
  }

  @Get('featured')
  findFeatured() {
    return this.moviesService.findFeatured();
  }

  @Get('trending')
  findTrending() {
    return this.moviesService.findTrending();
  }

  @Get('top-rated')
  findTopRated() {
    return this.moviesService.findTopRated();
  }

  @Get('genres')
  findGenres() {
    return this.moviesService.findGenres();
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.moviesService.findById(id);
  }
}
