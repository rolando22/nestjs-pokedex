import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';

import { PokemonService } from './pokemon.service';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { PaginationDto } from '@common/dtos/pagination.dto';
import { ParseMongoIdPipe } from '@common/pipes/parse-mongo-id/parse-mongo-id.pipe';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Get()
  async findAll(@Query() paginationDto: PaginationDto) {
    const pokemons = await this.pokemonService.findAll(paginationDto);

    return {
      data: pokemons,
    };
  }

  @Get(':term')
  async findOne(@Param('term') term: string) {
    const pokemon = await this.pokemonService.findOne(term);

    return {
      data: pokemon,
    };
  }

  @Post()
  async create(@Body() createPokemonDto: CreatePokemonDto) {
    const newPokemon = await this.pokemonService.create(createPokemonDto);

    return {
      message: 'Pokemon created successfully',
      data: newPokemon,
    };
  }

  @Patch(':term')
  async update(
    @Param('term') term: string,
    @Body() updatePokemonDto: UpdatePokemonDto,
  ) {
    const pokemon = await this.pokemonService.update(term, updatePokemonDto);

    return {
      message: 'Pokemon updated successfully',
      data: pokemon,
    };
  }

  @Delete(':id')
  async remove(@Param('id', ParseMongoIdPipe) id: string) {
    const pokemon = await this.pokemonService.remove(id);

    return {
      message: 'Pokemon deleted successfully',
      data: pokemon,
    };
  }
}
