import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';

import { Pokemon } from './entities/pokemon.entity';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { PaginationDto } from '@common/dtos/pagination.dto';

interface MongoError extends Error {
  code?: number;
  keyValue?: any;
}

@Injectable()
export class PokemonService {
  constructor(
    @InjectModel(Pokemon.name) private readonly pokemonModel: Model<Pokemon>,
  ) {}

  async findAll(paginationDto: PaginationDto): Promise<Pokemon[]> {
    const { limit = 10, offset = 0 } = paginationDto;

    const pokemons = await this.pokemonModel
      .find()
      .limit(limit)
      .skip(offset)
      .sort({ no: 1 })
      .select('-__v -createdAt -updatedAt');

    return pokemons;
  }

  async findOne(term: string): Promise<Pokemon> {
    let pokemon: Pokemon | null = null;

    if (!isNaN(+term)) {
      pokemon = await this.pokemonModel.findOne({ no: term });
    }

    if (!pokemon && isValidObjectId(term)) {
      pokemon = await this.pokemonModel.findById(term);
    }

    if (!pokemon) {
      pokemon = await this.pokemonModel.findOne({
        name: { $regex: `^${term.trim()}$`, $options: 'i' },
      });
    }

    if (!pokemon) {
      throw new BadRequestException(
        `Pokemon with id, no or name "${term}" not found`,
      );
    }

    return pokemon;
  }

  async create(createPokemonDto: CreatePokemonDto): Promise<Pokemon> {
    try {
      const newPokemon = await this.pokemonModel.create(createPokemonDto);
      return newPokemon;
    } catch (error) {
      throw this.handleExceptions(error as MongoError);
    }
  }

  async createMany(createPokemonDtos: CreatePokemonDto[]): Promise<Pokemon[]> {
    try {
      const newPokemons = await this.pokemonModel.insertMany(createPokemonDtos);
      return newPokemons;
    } catch (error) {
      throw this.handleExceptions(error as MongoError);
    }
  }

  async update(
    term: string,
    updatePokemonDto: UpdatePokemonDto,
  ): Promise<Pokemon> {
    const pokemon = await this.findOne(term);

    try {
      const updatedPokemon = await this.pokemonModel.findByIdAndUpdate(
        pokemon._id,
        updatePokemonDto,
        {
          new: true,
        },
      );

      return updatedPokemon!.toJSON();
    } catch (error) {
      throw this.handleExceptions(error as MongoError);
    }
  }

  async remove(id: string) {
    const deletedPokemon = await this.pokemonModel.findByIdAndDelete(id);

    if (!deletedPokemon) {
      throw new BadRequestException(`Pokemon with id "${id}" not found`);
    }

    return deletedPokemon.toJSON();
  }

  async removeAll() {
    await this.pokemonModel.deleteMany({});
  }

  private handleExceptions(error: MongoError) {
    if (error?.code === 11000) {
      return new BadRequestException(
        `Pokemon exists in db ${JSON.stringify(error?.keyValue)}`,
      );
    }

    console.log(error);
    return new InternalServerErrorException(
      `Can't create Pokemon - Check server logs`,
    );
  }
}
