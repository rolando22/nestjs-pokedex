import { Injectable } from '@nestjs/common';

import { PokemonService } from '@pokemon/pokemon.service';
import { AxiosAdapter } from '@common/adapters/axios.adapter';

import type { PokeAPIResponse } from './interfaces/PokeApiResponse';

@Injectable()
export class SeedService {
  constructor(
    private readonly pokemonService: PokemonService,
    private readonly http: AxiosAdapter,
  ) {}

  async executeSeed() {
    await this.pokemonService.removeAll();

    const data = await this.http.get<PokeAPIResponse>(
      'https://pokeapi.co/api/v2/pokemon?limit=650',
    );

    const pokemonsToInsert = data.results.map(({ name, url }) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1), // Capitalizing the first letter
      no: Number(url.split('/').at(-2)), // Extracting the number from the URL
    }));

    await this.pokemonService.createMany(pokemonsToInsert);

    return 'Seed executed successfully';
  }
}
