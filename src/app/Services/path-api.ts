import { computed, effect, inject, Service, Signal, signal } from '@angular/core';
import { PATH_CONFIG } from '../Shared/path-config';
import { Path } from '../Shared/Models/path';
import { PathService } from './path-service';
import { httpResource } from '@angular/common/http';
import { ErrorService } from './error-service';

interface DragonBallCharacter {
  id: number;
  name: string;
  description?: string;
  image?: string;
  affiliation?: string;
}

// Interface for the response of the Characters
// interface CharacterResponse {
//     items: DragonBallCharacter[]
// }

export interface CharacterResponse {
  items: DragonBallCharacter[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
}

// Helper function to convert DragonBallCharacter into an object matching Path model
export function toPath(character: DragonBallCharacter): Path {
  return {
    _id: String(character.id),
    name: character.name,
    description: character.description,
    image: character.image,
    affiliation: character.affiliation,
  };
}

@Service()
export class PathApi {
    protected pathServ = inject(PathService);
    // Inject config file into service
    private config = inject(PATH_CONFIG);
    private errorServ = inject(ErrorService);
    // Inject HTTP Client to fetch Star Wars characters
    // FINISHED: PART 3 - Load API Data
    protected url = `${this.config.apiBaseUrl}/characters`

    // constructor(){
    //     effect(() => {
    //         // Setting characters to the new characters from the response data when value changes / Remove locally
    //         const res = this.paths.value();
    //         this.pathServ.setCharacters(res.data);
    //     })
    // }

    // paths = httpResource<CharacterResponse>(
    //     () => `${this.url}`,
    //     {defaultValue: {data: []}}
    
    // )
    constructor() {
        effect(() => {

            const response = this.paths.value();
            this.pathServ.setCharacters(response.items.map(toPath));

        });
    }

    // paths = httpResource<CharacterResponse>(
    //     () => this.url,
    //     { defaultValue: { items: [] } }
    // );

    // FINISHED: Pagination Step 1 correctly using httpResource with the extra meta key from the server
    paths = httpResource<CharacterResponse>(
        () => this.url,
        {
            defaultValue: {
            items: [],
                meta: {
                    totalItems: 0,
                    itemCount: 0,
                    itemsPerPage: 10,
                    totalPages: 0,
                    currentPage: 1,
                },
            },
        }
    );

    pagedPaths(pageIndex: Signal<number>, pageSize: Signal<number>) {
        return httpResource<CharacterResponse>(
            () => ({
                url: this.url,
                params: {
                    page: String(pageIndex() + 1),
                    limit: String(pageSize()),
                },
            }),
            {
                defaultValue: {
                    items: [],
                    meta: {
                    totalItems: 0,
                    itemCount: 0,
                    itemsPerPage: 10,
                    totalPages: 0,
                    currentPage: 1,
                    },
                },
            }
        );
    }
    
    
    
    // HTTPResource

    // byId(id: Signal<string>) {
    //     return httpResource<Path>(() => `${this.url}/${id()}`);
    // }
    byId(id: Signal<string | number | null | undefined>) {
        return httpResource<DragonBallCharacter>(() => {
            const characterId = Number(id());

            if (!Number.isInteger(characterId) || characterId <= 0) {
            return undefined;
            }

            return `${this.url}/${characterId}`;
        });
    }

    // byIds(ids: Signal<string[]>) {
    //     return httpResource<CharacterResponse>(
    //         () => ids().length
    //         ? { url: this.url, params: { by_ids: ids().join(',') } }
    //         : undefined,
    //         { defaultValue: { data: [] } }
    //     );
    // }

    // Taking the signal that contains the ID that we want
    // Returns the computed signal matching chars
    byIds(ids: Signal<string[]>) {
        return computed(() => {
            // new Set(array) creates a collection of unique values with the ids that are passed
        const filteredIds = new Set(ids());
        const characters = this.paths.value().items;

        return characters
            .filter(character => filteredIds.has(String(character.id)))
            .map(toPath);
        });
    }

    
}
