import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';

import { PokemonService } from './pokemon.service';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Get()
  findAll() {
    return this.pokemonService.findAll();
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
  remove(@Param('id') id: string) {
    return this.pokemonService.remove(+id);
  }
}
